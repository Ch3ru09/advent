from functools import reduce

path = "./day1/data.txt"

with open(path, "r", encoding="utf-8") as file:
    numbers = [int(line) for line in file]

    count: dict = {}

    for number in numbers:
        if number in count.keys():
            count[number] += 1
        else:
            count[number] = 1

    minimum = []
    numbers = []
    for key, value in count.items():
        continuing = False

        for index, m in enumerate(minimum):
            if m >= value:
                minimum.insert(index, value)
                numbers.insert(index, key)
                if len(minimum) < 3:
                    continuing = True
                break

        if continuing:
            continue

        if len(minimum) < 3:
            numbers.append(key)
            minimum.append(value)
            continue

        minimum = minimum[:3]
        numbers = numbers[:3]


    answer = reduce(lambda acc, curr: acc*curr, numbers)
    print(answer)


# * 192262290