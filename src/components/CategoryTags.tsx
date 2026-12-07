import { Chip, Stack } from "@mui/material";

interface CategoryTagsProps {
  categories: string[];
}

function CategoryTags({ categories }: CategoryTagsProps) {
  return (
    <Stack direction="row" sx={{ flexWrap: "wrap", gap: 0.75 }}>
      {categories.map((category) => (
        <Chip
          key={category}
          label={category}
          size="small"
          sx={{ bgcolor: "#fae9df", color: "#86370f" }}
        />
      ))}
    </Stack>
  );
}

export default CategoryTags;
