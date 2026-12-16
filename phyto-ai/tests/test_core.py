import sys
import unittest
from pathlib import Path

BASE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(BASE))

from recognize import get_candidates, validate_image
from prompts import build_user_prompt
from PIL import Image
import io


class RecognitionTests(unittest.TestCase):

    def test_candidate_collection(self):
        candidates = get_candidates()
        self.assertGreaterEqual(len(candidates), 40)

    def test_scientific_names_are_present(self):
        for scientific_name, common_name in get_candidates():
            self.assertTrue(scientific_name)
            self.assertTrue(common_name)
            self.assertIn(" ", scientific_name)

    def test_invalid_image_rejected(self):
        with self.assertRaises(ValueError):
            validate_image(b"not an image")

    def test_valid_image(self):
        image = Image.new("RGB", (100, 100), "green")
        output = io.BytesIO()
        image.save(output, format="PNG")

        result = validate_image(output.getvalue())
        self.assertEqual(result.mode, "RGB")
        self.assertEqual(result.size, (100, 100))


class PromptTests(unittest.TestCase):

    def test_user_instructions_preserved(self):
        prompt = build_user_prompt(
            "Give exactly three sections.",
            "English",
            "detailed",
            "Test evidence"
        )

        self.assertIn("Give exactly three sections.", prompt)
        self.assertIn("Test evidence", prompt)
        self.assertIn("English", prompt)


if __name__ == "__main__":
    unittest.main()
