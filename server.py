import json

with open("data/works.json","r",encoding="utf-8") as file:
    works = json.load(file)

for work in works:
    print(work["title"])
