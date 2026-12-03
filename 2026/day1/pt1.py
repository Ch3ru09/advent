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

    maximum = []
    numbers = []
    for key, value in count.items():
        continuing = False
        
        # if len(maximum) < 1:
        #     numbers.append(key)
        #     maximum.append(value)
        #     continue

        for index, m in enumerate(maximum):
            if m <= value:
                maximum.insert(index, value)
                numbers.insert(index, key)
                if len(maximum) < 3:
                    continuing = True
                break

        if continuing:
            continue

        if len(maximum) < 3:
            numbers.append(key)
            maximum.append(value)
            continue

        maximum = maximum[:3]
        numbers = numbers[:3]


    
    answer = reduce(lambda acc, curr: acc*curr, numbers)
    print(answer)


# * 66505852