#!/usr/bin/env python3
"""Generate exercisesData.js from exercise_database.xlsx."""

import argparse
import json
import os
import re
import tempfile
import unicodedata
from pathlib import Path

from openpyxl import load_workbook


ROOT = Path(__file__).resolve().parent
DEFAULT_WORKBOOK = ROOT / "exercise_database.xlsx"
DEFAULT_OUTPUT = ROOT / "exercisesData.js"
LOOKUP_SHEETS = {
    "materials": "materials",
    "categorie": "categories",
    "onderdeel": "event_groups",
}


def read_sheet_rows(workbook, sheet_name, required_columns):
    if sheet_name not in workbook.sheetnames:
        raise ValueError(f"Vereist werkblad ontbreekt: {sheet_name}")

    worksheet = workbook[sheet_name]
    header_row = next(
        worksheet.iter_rows(min_row=1, max_row=1, values_only=True), ()
    )
    headers = [
        str(value).strip() if value is not None else "" for value in header_row
    ]
    if len(headers) != len(set(headers)):
        raise ValueError(f"Dubbele kolomnaam in werkblad '{sheet_name}'.")

    missing = set(required_columns) - set(headers)
    if missing:
        raise ValueError(
            f"Ontbrekende kolommen in werkblad '{sheet_name}': "
            + ", ".join(sorted(missing))
        )

    rows = []
    for row_number, values in enumerate(
        worksheet.iter_rows(min_row=2, values_only=True), start=2
    ):
        row = {
            header: values[index] if index < len(values) else None
            for index, header in enumerate(headers)
            if header
        }
        if all(value is None or value == "" for value in row.values()):
            continue
        rows.append((row_number, row))
    return rows


def required_text(value, sheet_name, row_number, column):
    if not isinstance(value, str) or not value.strip():
        raise ValueError(
            f"Lege of ongeldige waarde in {sheet_name}!{column}{row_number}."
        )
    return value.strip()


def lookup_table(workbook, sheet_name):
    values = {}
    labels = set()
    for row_number, row in read_sheet_rows(
        workbook, sheet_name, ["ID", "Label"]
    ):
        key = required_text(row["ID"], sheet_name, row_number, "A")
        label = required_text(row["Label"], sheet_name, row_number, "B")
        if key in values or label.casefold() in labels:
            raise ValueError(
                f"Dubbele ID of label in werkblad '{sheet_name}', rij {row_number}."
            )
        values[key] = label
        labels.add(label.casefold())
    return values


def split_ids(value, lookup, field, sheet_name, row_number, required=False):
    if value is None or value == "":
        if required:
            raise ValueError(
                f"Lege waarde voor '{field}' in {sheet_name}, rij {row_number}."
            )
        return []
    if not isinstance(value, str):
        value = str(value)
    ids = [
        item.strip()
        for item in re.split(r"[;\r\n]+", value)
        if item.strip()
    ]
    result = []
    for key in ids:
        if key not in lookup:
            raise ValueError(
                f"Onbekende ID '{key}' voor '{field}' in "
                f"{sheet_name}, rij {row_number}."
            )
        if key not in result:
            result.append(key)
    if required and not result:
        raise ValueError(
            f"Lege waarde voor '{field}' in {sheet_name}, rij {row_number}."
        )
    return result


def make_id(name, existing_ids):
    normalized = unicodedata.normalize("NFKD", name)
    ascii_name = normalized.encode("ascii", "ignore").decode("ascii").lower()
    base = re.sub(r"[^a-z0-9]+", "-", ascii_name).strip("-") or "oefening"
    candidate = base
    suffix = 2
    while candidate in existing_ids:
        candidate = f"{base}-{suffix}"
        suffix += 1
    return candidate


def cell_text(value):
    if value is None:
        return ""
    return str(value).strip()


def load_exercises(workbook_path):
    workbook = load_workbook(workbook_path, read_only=True, data_only=True)
    try:
        lookups = {
            output_name: lookup_table(workbook, sheet_name)
            for sheet_name, output_name in LOOKUP_SHEETS.items()
        }
        exercise_sheets = [
            sheet_name
            for sheet_name in workbook.sheetnames
            if sheet_name not in LOOKUP_SHEETS
        ]
        if not exercise_sheets:
            raise ValueError("Geen werkbladen met oefeningen gevonden.")

        exercises = []
        seen_ids = set()
        for sheet_name in exercise_sheets:
            header_values = next(
                workbook[sheet_name].iter_rows(
                    min_row=1, max_row=1, values_only=True
                ),
                (),
            )
            headers = {str(value).strip() for value in header_values if value}
            if "Categorie" in headers:
                category_column = "Categorie"
            elif "Catergorie" in headers:
                category_column = "Catergorie"
            else:
                raise ValueError(
                    f"Ontbrekende kolom in werkblad '{sheet_name}': "
                    "Categorie (of Catergorie)."
                )
            rows = read_sheet_rows(
                workbook,
                sheet_name,
                [
                    "Naam",
                    "Omschrijving",
                    "Materiaal",
                    "Doel / KPI",
                    "Link/URL",
                    category_column,
                    "Onderdeel",
                    "Variatie",
                ],
            )

            for row_number, row in rows:
                name = cell_text(row["Naam"])
                if not name:
                    raise ValueError(f"Lege naam in {sheet_name}, rij {row_number}.")
                exercise_id = make_id(name, seen_ids)
                seen_ids.add(exercise_id)

                exercises.append(
                    {
                        "id": exercise_id,
                        "naam": name,
                        "omschrijving": cell_text(row["Omschrijving"]),
                        "materiaal": split_ids(
                            row["Materiaal"],
                            lookups["materials"],
                            "Materiaal",
                            sheet_name,
                            row_number,
                        ),
                        "doel": cell_text(row["Doel / KPI"]),
                        "url": cell_text(row["Link/URL"]),
                        "categorieen": split_ids(
                            row[category_column],
                            lookups["categories"],
                            category_column,
                            sheet_name,
                            row_number,
                            required=True,
                        ),
                        "onderdelen": split_ids(
                            row["Onderdeel"],
                            lookups["event_groups"],
                            "Onderdeel",
                            sheet_name,
                            row_number,
                            required=True,
                        ),
                        "variatie": cell_text(row["Variatie"]),
                    }
                )

        categories = {
            key: {"label": label, "icon": "", "kleur": "secondary"}
            for key, label in lookups["categories"].items()
        }
        return {
            "materials": lookups["materials"],
            "categories": categories,
            "event_groups": lookups["event_groups"],
            "exercises": exercises,
        }
    finally:
        workbook.close()


def render_javascript(data):
    content = "/*\n * Generated from exercise_database.xlsx.\n * Edit the workbook and run generate_exercises.py; do not edit this file.\n */\n"
    for name in ("materials", "categories", "event_groups", "exercises"):
        constant = {
            "materials": "MATERIALS",
            "categories": "CATEGORIES",
            "event_groups": "EVENT_GROUPS",
            "exercises": "EXERCISES",
        }[name]
        content += (
            f"\nconst {constant} = "
            + json.dumps(data[name], ensure_ascii=False, indent=2)
            + ";\n"
        )
    return content


def write_output(output_path, content):
    output_path.parent.mkdir(parents=True, exist_ok=True)
    temporary_path = None
    try:
        with tempfile.NamedTemporaryFile(
            mode="w",
            encoding="utf-8",
            dir=output_path.parent,
            prefix=f".{output_path.name}.",
            suffix=".tmp",
            delete=False,
        ) as temporary_file:
            temporary_path = Path(temporary_file.name)
            temporary_file.write(content)
        os.replace(temporary_path, output_path)
    finally:
        if temporary_path is not None and temporary_path.exists():
            temporary_path.unlink()


def main(argv=None):
    parser = argparse.ArgumentParser(
        description="Genereer exercisesData.js vanuit exercise_database.xlsx."
    )
    parser.add_argument(
        "workbook",
        nargs="?",
        type=Path,
        default=DEFAULT_WORKBOOK,
        help=f"Excel-bronbestand (standaard: {DEFAULT_WORKBOOK.name})",
    )
    parser.add_argument(
        "-o",
        "--output",
        type=Path,
        default=DEFAULT_OUTPUT,
        help=f"JavaScript-uitvoerbestand (standaard: {DEFAULT_OUTPUT.name})",
    )
    args = parser.parse_args(argv)

    try:
        data = load_exercises(args.workbook)
        write_output(args.output, render_javascript(data))
    except (OSError, ValueError) as error:
        parser.error(str(error))

    print(f"{len(data['exercises'])} oefeningen geschreven naar {args.output}")


if __name__ == "__main__":
    main()
