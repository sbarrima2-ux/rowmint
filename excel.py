"""Convert a trusted .xlsx worksheet into the AI repair input format."""
import csv
from datetime import date, datetime
from pathlib import Path
import sys
from openpyxl import load_workbook

def convert(path, stream):
    book = load_workbook(path, read_only=True, data_only=False, keep_links=False)
    try:
        sheet = book.active
        writer = csv.writer(stream)
        for index, cells in enumerate(sheet.iter_rows(), 1):
            if index > 21 or len(cells) > 3:
                raise ValueError('Expected three columns and up to 20 data rows.')
            row = []
            for cell in cells:
                if cell.data_type == 'f':
                    raise ValueError(f'Export values only. Formula at {cell.coordinate}.')
                value = cell.value
                if isinstance(value, (date, datetime)):
                    value = value.strftime('%Y-%m-%d')
                row.append(value)
            writer.writerow(row)
    finally:
        book.close()

if __name__ == '__main__':
    convert(Path(sys.argv[1]), sys.stdout)
