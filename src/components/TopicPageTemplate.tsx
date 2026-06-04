import { Box, Paper, Typography } from "@mui/material";

type TopicPageTemplateProps = {
  topicTitle: string;
  overview: string;
  highlights: string[];
  nextStep: string;
};

export function TopicPageTemplate({
  topicTitle,
  overview,
  highlights,
  nextStep,
}: TopicPageTemplateProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        width: "min(100%, 820px)",
        p: { xs: 3, md: 4 },
        borderRadius: 4,
        border: "1px solid rgba(148, 163, 184, 0.18)",
        bgcolor: "rgba(255, 255, 255, 0.82)",
        backdropFilter: "blur(22px)",
        boxShadow: "0 24px 70px rgba(15, 23, 42, 0.12)",
      }}
    >
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          <Typography
            variant="overline"
            sx={{ color: "primary.main", fontWeight: 800 }}
          >
            Página do subtópico
          </Typography>
          <Typography
            variant="h4"
            sx={{ fontWeight: 900, letterSpacing: "-0.04em" }}
          >
            {topicTitle}
          </Typography>
          <Typography color="text.secondary">{overview}</Typography>
        </Box>

        <Paper
          elevation={0}
          sx={{
            p: 3,
            borderRadius: 3,
            background:
              "linear-gradient(135deg, rgba(59, 130, 246, 0.08), rgba(99, 102, 241, 0.12))",
          }}
        >
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.25 }}>
            <Typography
              variant="overline"
              sx={{ color: "primary.main", fontWeight: 800 }}
            >
              Resumo
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 800 }}>
              {overview}
            </Typography>
          </Box>
        </Paper>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
            gap: 2,
          }}
        >
          {highlights.map((highlight) => (
            <Paper
              key={highlight}
              elevation={0}
              sx={{ p: 2.25, borderRadius: 3, border: "1px solid #e2e8f0" }}
            >
              <Typography color="text.secondary">{highlight}</Typography>
            </Paper>
          ))}
        </Box>

        <Paper
          elevation={0}
          sx={{ p: 2.25, borderRadius: 3, border: "1px solid #e2e8f0" }}
        >
          <Typography
            variant="overline"
            sx={{ color: "primary.main", fontWeight: 800 }}
          >
            Próximo passo
          </Typography>
          <Typography color="text.secondary">{nextStep}</Typography>
        </Paper>
      </Box>
    </Paper>
  );
}
