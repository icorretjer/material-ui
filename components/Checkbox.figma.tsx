import figma from "@figma/code-connect";
import { Checkbox } from "@mui/material";

figma.connect(
  Checkbox,
  "https://www.figma.com/design/FILE_KEY/FILE_NAME?node-id=NODE_ID",
  {
    // Replace this placeholder with a real published component URL from your Figma team library.
    props: {
      checked: figma.boolean("Checked"),
      disabled: figma.boolean("Disabled")
    },
    example: ({ checked, disabled }) => (
      <Checkbox checked={checked} disabled={disabled} />
    )
  }
);
