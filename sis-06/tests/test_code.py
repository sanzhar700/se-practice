"""Common pre-written cases run against the code implementation."""
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "code"))
from app import check


class EventSeatCases(unittest.TestCase):
    def test_t1_normal(self):
        self.assertEqual(check(12, 3, 2), "ACCEPT: 2 seats; 7 remain.")

    def test_t2_lower_boundary(self):
        self.assertEqual(check(12, 0, 1), "ACCEPT: 1 seat; 11 remain.")

    def test_t3_upper_boundary(self):
        self.assertEqual(check(12, 8, 4), "ACCEPT: 4 seats; 0 remain.")

    def test_t4_zero_request(self):
        self.assertTrue(check(12, 3, 0).startswith("INVALID:"))

    def test_t5_above_request_limit(self):
        self.assertTrue(check(12, 3, 5).startswith("INVALID:"))

    def test_t6_confirmed_cannot_exceed_capacity(self):
        self.assertTrue(check(12, 13, 1).startswith("INVALID:"))

    def test_t7_read_only_repeat(self):
        first = check(12, 3, 2)
        second = check(12, 3, 2)
        self.assertEqual(first, second)

    def test_t8_nonnumeric_capacity(self):
        self.assertTrue(check("twelve", 3, 1).startswith("ERROR:"))

    def test_missing_capacity_is_reported_not_crashed(self):
        self.assertTrue(check(None, 3, 1).startswith("ERROR:"))


if __name__ == "__main__":
    unittest.main()
