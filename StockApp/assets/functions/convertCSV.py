import csv 
import json 


inputCSV = r"StockApp\assets\data\NYSEStocks.csv"
outputJSON = r"StockApp\assets\data\NYSEStocks.json"

data = []

with open(inputCSV, mode='r', newline='', encoding='utf-8') as csvfile:
    reader = csv.DictReader(csvfile)
    for row in reader:
        if row['ACT Symbol'].strip() and row['Company Name'].strip():
            entry = {
                "label": row['Company Name'].strip(),
                "symbol": f"NYSE:{row['ACT Symbol'].strip()}"
            }
            data.append(entry)

with open(outputJSON, mode='w', encoding='utf-8') as jsonfile:
    json.dump(data, jsonfile, indent=4)

