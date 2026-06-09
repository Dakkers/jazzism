import z from "zod";

export const endingSchema = z.object({
  Chords: z.string(),
});

export const sectionSchema = z.object({
  Label: z.string(),
  MainSegment: z.object({ Chords: z.string() }),
  Endings: z.array(endingSchema).optional(),
});

export const chartSchema = z.object({
  Title: z.string(),
  Composer: z.string(),
  Key: z.string(),
  Rhythm: z.string(),
  TimeSignature: z.string(),
  Sections: z.array(sectionSchema),
});

export type Section = z.infer<typeof sectionSchema>;
