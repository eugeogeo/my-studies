import { useMemo, useState } from "react";
import { Box, Button, Paper, Stack, Typography } from "@mui/material";

const riseIn = {
  "@keyframes riseIn": {
    "0%": { opacity: 0, transform: "translateY(14px) scale(0.98)" },
    "100%": { opacity: 1, transform: "translateY(0) scale(1)" },
  },
};

const pulseGlow = {
  "@keyframes pulseGlow": {
    "0%, 100%": { boxShadow: "0 0 0 0 rgba(37, 99, 235, 0.0)" },
    "50%": { boxShadow: "0 0 0 10px rgba(37, 99, 235, 0.12)" },
  },
};

const swapFlash = {
  "@keyframes swapFlash": {
    "0%": { transform: "scale(1)", filter: "brightness(1)" },
    "50%": { transform: "scale(1.02)", filter: "brightness(1.08)" },
    "100%": { transform: "scale(1)", filter: "brightness(1)" },
  },
};

const floatBorder = {
  "@keyframes floatBorder": {
    "0%, 100%": { transform: "translateY(0)" },
    "50%": { transform: "translateY(-3px)" },
  },
};

type BubbleStep = {
  kind: "compare" | "swap" | "finished";
  passIndex: number;
  compareIndex: number;
  vector: number[];
  auxiliary: number | null;
  leftIndex: number | null;
  rightIndex: number | null;
  description: string;
};

function buildBubbleSteps(initialVector: number[]) {
  const workingVector = [...initialVector];
  const steps: BubbleStep[] = [];

  for (
    let passIndex = 0;
    passIndex < workingVector.length - 1;
    passIndex += 1
  ) {
    for (
      let compareIndex = 0;
      compareIndex < workingVector.length - 1 - passIndex;
      compareIndex += 1
    ) {
      const left = workingVector[compareIndex];
      const right = workingVector[compareIndex + 1];

      steps.push({
        kind: "compare",
        passIndex,
        compareIndex,
        vector: [...workingVector],
        auxiliary: null,
        leftIndex: compareIndex,
        rightIndex: compareIndex + 1,
        description: `Comparando ${left} e ${right}.`,
      });

      if (left > right) {
        const auxiliary = workingVector[compareIndex];
        workingVector[compareIndex] = workingVector[compareIndex + 1];
        workingVector[compareIndex + 1] = auxiliary;

        steps.push({
          kind: "swap",
          passIndex,
          compareIndex,
          vector: [...workingVector],
          auxiliary,
          leftIndex: compareIndex,
          rightIndex: compareIndex + 1,
          description: `Como ${left} é maior que ${right}, faz a troca usando a variável auxiliar.`,
        });
      }
    }
  }

  steps.push({
    kind: "finished",
    passIndex: Math.max(workingVector.length - 1, 0),
    compareIndex: 0,
    vector: [...workingVector],
    auxiliary: null,
    leftIndex: null,
    rightIndex: null,
    description: "Fim da simulação. O vetor está ordenado em ordem crescente.",
  });

  return steps;
}

function VectorView({
  vector,
  highlightedIndexes = [],
  swapped = false,
}: {
  vector: number[];
  highlightedIndexes?: number[];
  swapped?: boolean;
}) {
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        gap: 1,
        ...pulseGlow,
        ...swapFlash,
      }}
    >
      {vector.map((value, index) => {
        const isHighlighted = highlightedIndexes.includes(index);

        return (
          <Paper
            key={`${value}-${index}`}
            elevation={0}
            sx={{
              minWidth: 56,
              px: 1.5,
              py: 1.25,
              borderRadius: 2.5,
              border: isHighlighted ? "2px solid #2563eb" : "1px solid #cbd5e1",
              bgcolor: isHighlighted
                ? "rgba(37, 99, 235, 0.08)"
                : "rgba(255, 255, 255, 0.96)",
              textAlign: "center",
              transition: "all 180ms ease",
              animation: isHighlighted
                ? "pulseGlow 1s ease-in-out infinite"
                : swapped
                  ? "swapFlash 240ms ease"
                  : "none",
              transformOrigin: "center",
            }}
          >
            <Typography
              sx={{
                fontWeight: 900,
                color: isHighlighted ? "primary.main" : "text.primary",
              }}
            >
              {value}
            </Typography>
          </Paper>
        );
      })}
    </Box>
  );
}

export function BubbleSortPage() {
  const initialVector = useMemo(() => [5, 1, 4, 2, 8], []);
  const steps = useMemo(() => buildBubbleSteps(initialVector), [initialVector]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const currentStep = steps[currentStepIndex] ?? steps[steps.length - 1];
  const isFinished = currentStep.kind === "finished";

  const nextStep = () => {
    setCurrentStepIndex((value) => Math.min(value + 1, steps.length - 1));
  };

  const skipSteps = () => {
    setCurrentStepIndex(steps.length - 1);
  };

  return (
    <Box
      sx={{
        width: "min(100%, 820px)",
        p: { xs: 3, md: 4 },
        borderRadius: 4,
        border: "1px solid rgba(148, 163, 184, 0.18)",
        bgcolor: "rgba(255, 255, 255, 0.82)",
        backdropFilter: "blur(22px)",
        boxShadow: "0 24px 70px rgba(15, 23, 42, 0.12)",
        display: "grid",
        gap: 2.5,
        ...riseIn,
        animation: "riseIn 380ms ease",
      }}
    >
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
        <Typography
          variant="overline"
          sx={{ color: "primary.main", fontWeight: 800 }}
        >
          Bubble sort
        </Typography>
        <Typography
          variant="h4"
          sx={{ fontWeight: 900, letterSpacing: "-0.04em" }}
        >
          Simulação passo a passo
        </Typography>
        <Typography color="text.secondary">
          Clique em avançar para ver primeiro a comparação e depois a troca. O
          botão de pular leva direto ao resultado final.
        </Typography>
      </Box>

      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: 3,
          background:
            "linear-gradient(135deg, rgba(59, 130, 246, 0.08), rgba(99, 102, 241, 0.12))",
          ...floatBorder,
          animation: "floatBorder 5s ease-in-out infinite",
        }}
      >
        <Stack spacing={1.5}>
          <Typography
            variant="overline"
            sx={{ color: "primary.main", fontWeight: 800 }}
          >
            Vetor atual
          </Typography>
          <VectorView
            key={`${currentStepIndex}-${currentStep.kind}`}
            vector={currentStep.vector}
            highlightedIndexes={
              currentStep.leftIndex !== null && currentStep.rightIndex !== null
                ? [currentStep.leftIndex, currentStep.rightIndex]
                : []
            }
            swapped={currentStep.kind === "swap"}
          />
        </Stack>
      </Paper>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
          gap: 2,
        }}
      >
        <Paper
          elevation={0}
          key={`step-${currentStepIndex}`}
          sx={{
            p: 2.25,
            borderRadius: 3,
            border: "1px solid #e2e8f0",
            ...riseIn,
            animation: "riseIn 260ms ease",
          }}
        >
          <Typography
            variant="overline"
            sx={{ color: "primary.main", fontWeight: 800 }}
          >
            Passo atual
          </Typography>
          <Typography sx={{ fontWeight: 800 }}>
            {isFinished
              ? "Fim"
              : `Etapa ${currentStepIndex + 1} de ${steps.length - 1}`}
          </Typography>
        </Paper>

        <Paper
          elevation={0}
          key={`aux-${currentStepIndex}`}
          sx={{
            p: 2.25,
            borderRadius: 3,
            border: "1px solid #e2e8f0",
            ...riseIn,
            animation: "riseIn 300ms ease",
          }}
        >
          <Typography
            variant="overline"
            sx={{ color: "primary.main", fontWeight: 800 }}
          >
            Variável auxiliar
          </Typography>
          <Typography sx={{ fontWeight: 800 }}>
            {currentStep.auxiliary ?? "-"}
          </Typography>
        </Paper>

        <Paper
          elevation={0}
          key={`action-${currentStepIndex}`}
          sx={{
            p: 2.25,
            borderRadius: 3,
            border: "1px solid #e2e8f0",
            ...riseIn,
            animation: "riseIn 340ms ease",
          }}
        >
          <Typography
            variant="overline"
            sx={{ color: "primary.main", fontWeight: 800 }}
          >
            Ação
          </Typography>
          <Typography sx={{ fontWeight: 800 }}>
            {currentStep.kind === "compare"
              ? "comparando"
              : currentStep.kind === "swap"
                ? "fazendo troca"
                : "finalizado"}
          </Typography>
        </Paper>
      </Box>

      <Paper
        elevation={0}
        sx={{
          p: 2.5,
          borderRadius: 3,
          border: "1px solid #e2e8f0",
          bgcolor:
            currentStep.kind === "swap"
              ? "rgba(59, 130, 246, 0.05)"
              : "rgba(248, 250, 252, 0.9)",
          ...riseIn,
          animation: "riseIn 320ms ease",
        }}
      >
        <Typography
          variant="overline"
          sx={{ color: "primary.main", fontWeight: 800 }}
        >
          O que o bubble faz agora
        </Typography>
        <Typography color="text.secondary">
          {currentStep.description}
        </Typography>
      </Paper>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 1.5,
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography color="text.secondary">
          Use avançar para ver a comparação e, no passo seguinte, a troca quando
          ela for necessária.
        </Typography>

        <Stack direction="row" spacing={1.5}>
          <Button
            variant="outlined"
            onClick={skipSteps}
            disabled={isFinished}
            sx={{
              transition: "transform 180ms ease",
              "&:hover": { transform: "translateY(-1px)" },
            }}
          >
            Pular passos
          </Button>
          <Button
            variant="contained"
            onClick={nextStep}
            disabled={isFinished}
            sx={{
              transition: "transform 180ms ease",
              "&:hover": { transform: "translateY(-1px)" },
            }}
          >
            Próximo passo
          </Button>
        </Stack>
      </Box>

      {isFinished ? (
        <Paper
          elevation={0}
          sx={{
            p: 2.5,
            borderRadius: 3,
            border: "1px solid #d1fae5",
            background:
              "linear-gradient(135deg, rgba(16, 185, 129, 0.08), rgba(59, 130, 246, 0.08))",
          }}
        >
          <Typography
            variant="overline"
            sx={{ color: "primary.main", fontWeight: 800 }}
          >
            Resultado final
          </Typography>
          <Typography color="text.secondary">
            O vetor terminou ordenado em ordem crescente.
          </Typography>
        </Paper>
      ) : null}
    </Box>
  );
}
