import tempfile
import unittest
from pathlib import Path

import importlib.util


SCRIPT = Path(__file__).with_name("dump-project.py")
SPEC = importlib.util.spec_from_file_location("dump_project", SCRIPT)
assert SPEC is not None and SPEC.loader is not None
dump_project = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(dump_project)


class DumpProjectTests(unittest.TestCase):
    def test_renders_nested_conditions_and_substacks(self) -> None:
        target = {
            "name": "Example",
            "blocks": {
                "hat": {
                    "opcode": "event_whenflagclicked",
                    "next": "if",
                    "topLevel": True,
                    "inputs": {},
                    "fields": {},
                },
                "if": {
                    "opcode": "control_if",
                    "next": None,
                    "inputs": {"CONDITION": [2, "condition"], "SUBSTACK": [2, "work"]},
                    "fields": {},
                },
                "condition": {
                    "opcode": "operator_equals",
                    "next": None,
                    "inputs": {"OPERAND1": [1, [10, "a"]], "OPERAND2": [1, [10, "b"]]},
                    "fields": {},
                },
                "work": {
                    "opcode": "looks_say",
                    "next": None,
                    "inputs": {"MESSAGE": [1, [10, "hello"]]},
                    "fields": {},
                },
            },
            "variables": {},
            "lists": {},
            "costumes": [],
            "sounds": [],
        }

        result = dump_project.dump_target(target)

        self.assertIn("when green flag clicked", result)
        self.assertIn("if condition=equals", result)
        self.assertIn("substack:", result)
        self.assertIn('message="hello"', result)

    def test_filename_is_stable_and_readable(self) -> None:
        self.assertEqual(dump_project.safe_filename("Start Hint"), "start-hint")
        self.assertEqual(dump_project.safe_filename("!!!"), "target")


if __name__ == "__main__":
    unittest.main()
