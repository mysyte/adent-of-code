def is_safe(report):
    """
    Check if a report is safe without dampener.
    Rules:
    - All increasing OR all decreasing
    - Adjacent difference between 1 and 3 (inclusive)
    """
    differences = [report[i+1] - report[i] for i in range(len(report)-1)]
    
    all_increasing = all(1 <= d <= 3 for d in differences)
    all_decreasing = all(-3 <= d <= -1 for d in differences)
    
    return all_increasing or all_decreasing


def is_safe_with_dampener(report):
    """
    Check if report is safe with Problem Dampener.
    Allows removing one bad level to make report safe.
    """
    if is_safe(report):
        return True
    
    # Try removing each level and check if it becomes safe
    for i in range(len(report)):
        dampened_report = report[:i] + report[i+1:]
        if is_safe(dampened_report):
            return True
    
    return False


def solve_puzzle(input_data):
    """
    Parse input and solve both parts.
    """
    reports = []
    for line in input_data.strip().split('\n'):
        if line.strip():
            reports.append(list(map(int, line.split())))
    
    # Part 1
    safe_count_part1 = sum(1 for r in reports if is_safe(r))
    
    # Part 2
    safe_count_part2 = sum(1 for r in reports if is_safe_with_dampener(r))
    
    return safe_count_part1, safe_count_part2


# Example usage with test data
if __name__ == "__main__":
    # Replace with your actual puzzle input
    test_input = """7 6 4 2 1
1 2 7 8 9
9 7 6 2 1
1 3 2 4 5
8 6 4 4 1
1 3 6 7 9"""
    
    part1, part2 = solve_puzzle(test_input)
    print(f"Part 1 (Safe reports): {part1}")
    print(f"Part 2 (With dampener): {part2}")
