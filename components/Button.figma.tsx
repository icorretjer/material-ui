import figma from "@figma/code-connect";
import { Button } from "@mui/material";

figma.connect(
  Button,
  "https://www.figma.com/design/FILE_KEY/FILE_NAME?node-id=NODE_ID",
  {
    // Replace this placeholder with a real published component URL from your Figma team library.
    props: {
      variant: figma.enum("Variant", {
        filled: "contained",
        outlined: "outlined",
        text: "text"
      }),
      color: figma.enum("Color", {
        primary: "primary",
        secondary: "secondary",
        success: "success",
        error: "error"
      }),
      disabled: figma.boolean("Disabled")
    },
    example: ({ variant, color, disabled }) => (
      <Button variant={variant} color={color} disabled={disabled}>
        Test Button
      </Button>
    )
  }
);
