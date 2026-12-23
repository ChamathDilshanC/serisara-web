/**
 * @file section-heading.tsx
 * @description The overline and title that open each section of the home page.
 * @author ChamathDilshanC
 * @created 2026-12-23
 * @lastModified 2026-12-23
 * @module components/sections
 */
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

interface SectionHeadingProps {
  /** Short label above the title, such as "Questions". */
  overline: string;
  title: string;
  /** Id of the title, for `aria-labelledby` of the section. */
  id: string;
  /** Widest the title may run, as a CSS length. */
  maxWidth?: string;
}

export function SectionHeading({ overline, title, id, maxWidth }: SectionHeadingProps) {
  return (
    <Box data-reveal>
      <Typography variant="overline" component="p">
        {overline}
      </Typography>
      <Typography variant="h2" id={id} sx={{ mt: 1, maxWidth }}>
        {title}
      </Typography>
    </Box>
  );
}
