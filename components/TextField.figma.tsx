import figma from "@figma/code-connect";
import { TextField } from "@mui/material";

figma.connect(
  TextField,
  "https://www.figma.com/design/FILE_KEY/FILE_NAME?node-id=NODE_ID",
  {
    // Replace this placeholder with a real published component URL from your Figma team library.
    props: {
      label: figma.string("Label"),
      variant: figma.enum("Variant", {
        outlined: "outlined",
        filled: "filled",
        standard: "standard"
      }),
      disabled: figma.boolean("Disabled"),
      error: figma.boolean("Error")
    },
    example: ({ label, variant, disabled, error }) => (
      <TextField
        label={label}
        variant={variant}
        disabled={disabled}
        error={error}
      />
    )
  }
);
