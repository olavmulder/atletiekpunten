import json
import sys
import tempfile
import unittest
from pathlib import Path

from openpyxl import Workbook

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from generate_exercises import load_exercises, render_javascript


EXERCISE_HEADERS = [
    "Naam",
    "Omschrijving",
    "Materiaal",
    "Doel / KPI",
    "Link/URL",
    "Catergorie",
    "Onderdeel",
    "Variatie",
]


def create_workbook(path, exercise_rows, category_header="Catergorie"):
    workbook = Workbook()
    materials = workbook.active
    materials.title = "materials"
    materials.append(["ID", "Label"])
    materials.append(["hekjes", "Gele hekjes"])
    materials.append(["touw", "Springtouwen"])

    categories = workbook.create_sheet("categorie")
    categories.append(["ID", "Label"])
    categories.append(["loopscholing", "Loopscholing"])
    categories.append(["stabiliteit", "Stabiliteit"])

    events = workbook.create_sheet("onderdeel")
    events.append(["ID", "Label"])
    events.append(["loopscholing", "Loopscholing"])
    events.append(["sprint", "Sprint"])

    exercises = workbook.create_sheet("Loopscholing")
    headers = [
        category_header if header == "Catergorie" else header
        for header in EXERCISE_HEADERS
    ]
    exercises.append(headers)
    for row in exercise_rows:
        exercises.append(
            [
                row.get(
                    header,
                    row.get("Categorie", "") if header == "Catergorie" else "",
                )
                for header in EXERCISE_HEADERS
            ]
        )

    workbook.save(path)


class GenerateExercisesTests(unittest.TestCase):
    def setUp(self):
        self.temporary_directory = tempfile.TemporaryDirectory()
        self.workbook_path = Path(self.temporary_directory.name) / "test.xlsx"

    def tearDown(self):
        self.temporary_directory.cleanup()

    def test_reads_ids_lookup_labels_multiple_categories_and_url(self):
        url = "https://example.test/Video?q=MixedCase&token=abc"
        create_workbook(
            self.workbook_path,
            [
                {
                    "Naam": "A-switch stil",
                    "Omschrijving": "snelle switch met stilstand",
                    "Materiaal": "touw;hekjes",
                    "Doel / KPI": "Snelle schaar/switch",
                    "Link/URL": url,
                    "Catergorie": "loopscholing;stabiliteit",
                    "Onderdeel": "loopscholing;sprint",
                    "Variatie": "Gebruik touw voor meer controle",
                }
            ],
        )

        data = load_exercises(self.workbook_path)
        exercise = data["exercises"][0]

        self.assertEqual(exercise["id"], "a-switch-stil")
        self.assertEqual(exercise["naam"], "A-switch stil")
        self.assertEqual(exercise["omschrijving"], "snelle switch met stilstand")
        self.assertEqual(exercise["materiaal"], ["touw", "hekjes"])
        self.assertEqual(exercise["doel"], "Snelle schaar/switch")
        self.assertEqual(exercise["url"], url)
        self.assertEqual(
            exercise["categorieen"], ["loopscholing", "stabiliteit"]
        )
        self.assertEqual(exercise["onderdelen"], ["loopscholing", "sprint"])
        self.assertEqual(exercise["variatie"], "Gebruik touw voor meer controle")
        self.assertEqual(data["materials"]["touw"], "Springtouwen")
        self.assertEqual(
            data["categories"]["loopscholing"]["label"], "Loopscholing"
        )
        self.assertEqual(data["event_groups"]["sprint"], "Sprint")
        self.assertIn(json.dumps(url), render_javascript(data))

    def test_accepts_correctly_spelled_category_header(self):
        create_workbook(
            self.workbook_path,
            [{"Naam": "Skipping", "Categorie": "loopscholing", "Onderdeel": "sprint"}],
            category_header="Categorie",
        )

        exercise = load_exercises(self.workbook_path)["exercises"][0]

        self.assertEqual(exercise["categorieen"], ["loopscholing"])
        self.assertEqual(exercise["onderdelen"], ["sprint"])

    def test_unknown_lookup_ids_are_rejected(self):
        create_workbook(
            self.workbook_path,
            [{"Naam": "Skipping", "Catergorie": "onbekend"}],
        )

        with self.assertRaisesRegex(ValueError, "Onbekende ID 'onbekend'"):
            load_exercises(self.workbook_path)

    def test_reads_the_real_workbook(self):
        workbook_path = Path(__file__).resolve().parents[1] / "exercise_database.xlsx"

        data = load_exercises(workbook_path)

        self.assertGreater(len(data["exercises"]), 0)
        self.assertTrue(all(ex["onderdelen"] for ex in data["exercises"]))
        self.assertTrue(all(ex["categorieen"] for ex in data["exercises"]))
        self.assertTrue(any(ex["url"] for ex in data["exercises"]))


if __name__ == "__main__":
    unittest.main()
