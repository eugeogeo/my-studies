import { useMemo, useState } from "react";
import { Box, Button, Paper, Typography } from "@mui/material";

type BubbleStep = {
  kind: "compare" | "swap" | "finished";
  passIndex: number;
  compareIndex: number;
  leftValue: number | null;
  rightValue: number | null;
  auxiliary: number | null;
  vector: number[];
  statusTitle: string;
  statusBody: string;
  activeLines: number[];
};

const pageMotion = {
  "@keyframes pageMotion": {
    "0%": { opacity: 0, transform: "translateY(16px)" },
    "100%": { opacity: 1, transform: "translateY(0)" },
  },
};

const cardLift = {
  "@keyframes cardLift": {
    "0%, 100%": { transform: "translateY(0)" },
    "50%": { transform: "translateY(-2px)" },
  },
};

const comparePulse = {
  "@keyframes comparePulse": {
    "0%, 100%": { boxShadow: "0 0 0 0 rgba(217, 119, 6, 0)" },
    "50%": { boxShadow: "0 0 0 10px rgba(217, 119, 6, 0.14)" },
  },
};

const swapFlash = {
  "@keyframes swapFlash": {
    "0%": { transform: "translateY(0) scale(1)" },
    "50%": { transform: "translateY(-2px) scale(1.04)" },
    "100%": { transform: "translateY(0) scale(1)" },
  },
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
      const leftValue = workingVector[compareIndex];
      const rightValue = workingVector[compareIndex + 1];

      steps.push({
        kind: "compare",
        passIndex,
        compareIndex,
        leftValue,
        rightValue,
        auxiliary: null,
        vector: [...workingVector],
        statusTitle: `STATUS: Comparando A[${compareIndex}]=${leftValue} e A[${compareIndex + 1}]=${rightValue}.`,
        statusBody: `Passo ${passIndex + 1}, J=${compareIndex}. O bubble verifica se o valor da esquerda precisa ir para frente.`,
        activeLines: [4, 5],
      });

      if (leftValue > rightValue) {
        const auxiliary = workingVector[compareIndex];
        workingVector[compareIndex] = workingVector[compareIndex + 1];
        workingVector[compareIndex + 1] = auxiliary;

        steps.push({
          kind: "swap",
          passIndex,
          compareIndex,
          leftValue,
          rightValue,
          auxiliary,
          vector: [...workingVector],
          statusTitle: `STATUS: O número ${leftValue} é maior que ${rightValue}.`,
          statusBody: `Movendo ${leftValue} para VAR AUX e trocando com ${rightValue}.`,
          activeLines: [5, 6, 7, 8],
        });
      }
    }
  }

  steps.push({
    kind: "finished",
    passIndex: Math.max(workingVector.length - 1, 0),
    compareIndex: 0,
    leftValue: null,
    rightValue: null,
    auxiliary: null,
    vector: [...workingVector],
    statusTitle: "STATUS: Execução finalizada.",
    statusBody: "O vetor terminou ordenado em ordem crescente.",
    activeLines: [3],
  });

  return steps;
}

function VectorCell({
  value,
  emphasized,
  swapped,
}: {
  value: number;
  emphasized: boolean;
  swapped: boolean;
}) {
  return (
    <Paper
      elevation={0}
      sx={{
        width: { xs: 44, sm: 54 },
        height: { xs: 44, sm: 54 },
        borderRadius: 2,
        border: emphasized ? "2px solid #d97706" : "1px solid #b7bec9",
        bgcolor: emphasized
          ? "rgba(255, 237, 213, 0.98)"
          : "rgba(255, 255, 255, 0.98)",
        display: "grid",
        placeItems: "center",
        position: "relative",
        boxShadow: emphasized ? "0 0 0 6px rgba(251, 191, 36, 0.16)" : "none",
        ...comparePulse,
        ...swapFlash,
        animation: emphasized
          ? "comparePulse 1s ease-in-out infinite"
          : swapped
            ? "swapFlash 260ms ease"
            : "none",
        transition: "all 180ms ease",
      }}
    >
      <Typography sx={{ fontWeight: 900, fontSize: { xs: 15, sm: 18 } }}>
        {value}
      </Typography>
    </Paper>
  );
}

function VectorRow({ step }: { step: BubbleStep }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 1.15,
        justifyContent: "center",
      }}
    >
      {step.vector.map((value, index) => (
        <VectorCell
          key={`${value}-${index}`}
          value={value}
          emphasized={
            index === step.compareIndex || index === step.compareIndex + 1
          }
          swapped={
            step.kind === "swap" &&
            (index === step.compareIndex || index === step.compareIndex + 1)
          }
        />
      ))}
    </Box>
  );
}

function PseudoCode({ activeLines }: { activeLines: number[] }) {
  const lines = [
    "1: bubbleSort(A):",
    "2:   n = length(A)",
    "3:   for i from 0 to n - 1:",
    "4:     for j from 0 to n - i - 2:",
    "5:       if A[j] > A[j + 1]:",
    "6:         aux = A[j]",
    "7:         A[j] = A[j + 1]",
    "8:         A[j + 1] = aux",
    "9:       fim",
  ];

  return (
    <Box
      sx={{
        display: "grid",
        gap: 0.25,
        fontFamily:
          'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
        fontSize: 13,
      }}
    >
      {lines.map((line) => {
        const lineNumber = Number(line.split(":", 1)[0]);
        const isActive = activeLines.includes(lineNumber);

        return (
          <Box
            key={line}
            sx={{
              px: 1,
              py: 0.55,
              borderRadius: 1.5,
              bgcolor: isActive ? "rgba(252, 211, 77, 0.82)" : "transparent",
              fontWeight: isActive ? 800 : 500,
              color: isActive ? "#0f172a" : "#334155",
              transition: "all 180ms ease",
            }}
          >
            {line}
          </Box>
        );
      })}
    </Box>
  );
}

export function BubbleSortPage() {
  const initialVector = useMemo(() => [8, 3, 5, 1, 9, 2, 7, 4], []);
  const steps = useMemo(() => buildBubbleSteps(initialVector), [initialVector]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const currentStep = steps[currentStepIndex] ?? steps[steps.length - 1];
  const isFinished = currentStep.kind === "finished";
  const currentValueLeft = currentStep.leftValue ?? "-";
  const currentValueRight = currentStep.rightValue ?? "-";

  const nextStep = () => {
    setCurrentStepIndex((value) => Math.min(value + 1, steps.length - 1));
  };

  const skipSteps = () => {
    setCurrentStepIndex(steps.length - 1);
  };

  return (
    <Box
      sx={{
        width: "min(100%, 1120px)",
        p: { xs: 2, md: 3 },
        borderRadius: 4,
        bgcolor: "rgba(255, 255, 255, 0.74)",
        border: "1px solid rgba(148, 163, 184, 0.16)",
        boxShadow: "0 26px 80px rgba(15, 23, 42, 0.14)",
        backdropFilter: "blur(18px)",
        display: "grid",
        gap: 2,
        ...pageMotion,
        animation: "pageMotion 320ms ease",
      }}
    >
      <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
        <Typography
          variant="overline"
          sx={{ color: "primary.main", fontWeight: 900 }}
        >
          Bubble sort
        </Typography>
        <Typography
          variant="h4"
          sx={{ fontWeight: 900, letterSpacing: "-0.04em" }}
        >
          Simulação visual do algoritmo
        </Typography>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "minmax(0, 1fr) 340px" },
          gap: 2,
          alignItems: "start",
        }}
      >
        <Box sx={{ display: "grid", gap: 1.75 }}>
          <Paper
            elevation={0}
            sx={{
              minHeight: 220,
              p: { xs: 2.25, md: 3 },
              borderRadius: 4,
              border: "1px solid #e2e8f0",
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.94), rgba(248,250,252,0.94))",
              position: "relative",
              overflow: "hidden",
              ...cardLift,
              animation: "cardLift 6s ease-in-out infinite",
            }}
          >
            <Box sx={{ display: "grid", gap: 1.5, alignContent: "start" }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  flexWrap: "wrap",
                }}
              >
                <Typography
                  variant="overline"
                  sx={{ color: "#0f172a", fontWeight: 900 }}
                >
                  Array atual
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: "text.secondary", fontWeight: 700 }}
                >
                  etapa {currentStepIndex + 1} de {steps.length}
                </Typography>
              </Box>

              <Box
                sx={{
                  minHeight: 120,
                  display: "grid",
                  placeItems: "center",
                  px: { xs: 0, md: 1 },
                }}
              >
                <VectorRow
                  key={`${currentStepIndex}-${currentStep.kind}`}
                  step={currentStep}
                />
              </Box>
            </Box>
          </Paper>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1.4fr 0.8fr" },
              gap: 1.5,
              alignItems: "end",
            }}
          >
            <Paper
              elevation={0}
              sx={{
                p: 1.5,
                borderRadius: 3,
                border: "1px solid #e2e8f0",
                bgcolor: "rgba(255,255,255,0.9)",
              }}
            >
              <Typography
                variant="body2"
                sx={{ color: "text.secondary", mb: 0.5 }}
              >
                {currentStep.kind === "finished"
                  ? "Vetor final"
                  : `A[${currentStep.compareIndex}]=${currentValueLeft}   A[${currentStep.compareIndex + 1}]=${currentValueRight}`}
              </Typography>
              <Typography
                variant="body2"
                sx={{ fontWeight: 800, color: "#0f172a" }}
              >
                Array Atual: [{currentStep.vector.join(", ")}]
              </Typography>
            </Paper>

            <Paper
              elevation={0}
              sx={{
                p: 1.5,
                borderRadius: 3,
                border: "1px solid #e2e8f0",
                bgcolor: "rgba(255,255,255,0.9)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 0.5,
              }}
            >
              <Typography
                variant="caption"
                sx={{ color: "text.secondary", fontWeight: 800 }}
              >
                VAR AUX
              </Typography>
              <Typography
                variant="h4"
                sx={{ fontWeight: 900, color: "#111827" }}
              >
                {currentStep.auxiliary ?? "-"}
              </Typography>
            </Paper>
          </Box>

          <Paper
            elevation={0}
            sx={{
              p: 1.5,
              borderRadius: 3,
              border: "1px solid #e2e8f0",
              bgcolor: "rgba(255,255,255,0.9)",
            }}
          >
            <Typography
              variant="body2"
              sx={{ color: "text.secondary", mb: 0.4 }}
            >
              {currentStep.statusTitle}
            </Typography>
            <Typography
              variant="body1"
              sx={{ fontWeight: 700, color: "#0f172a" }}
            >
              {currentStep.statusBody}
            </Typography>
          </Paper>

          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-start",
              gap: 1.5,
              flexWrap: "wrap",
            }}
          >
            <Button
              variant="outlined"
              onClick={skipSteps}
              disabled={isFinished}
              sx={{ borderRadius: 999, px: 2.5 }}
            >
              Pular passos
            </Button>
            <Button
              variant="contained"
              onClick={nextStep}
              disabled={isFinished}
              sx={{ borderRadius: 999, px: 2.5 }}
            >
              Próximo passo
            </Button>
          </Box>
        </Box>

        <Paper
          elevation={0}
          sx={{
            p: 1.5,
            borderRadius: 4,
            border: "1px solid #e2e8f0",
            bgcolor: "rgba(255,255,255,0.92)",
            display: "grid",
            gap: 1.5,
            position: "sticky",
            top: 16,
          }}
        >
          <Paper
            elevation={0}
            sx={{
              p: 1.5,
              borderRadius: 3,
              bgcolor: "linear-gradient(180deg, #fef3c7, #fde68a)",
              background: "linear-gradient(180deg, #fef3c7, #fde68a)",
              border: "1px solid #f59e0b",
            }}
          >
            <Typography
              variant="overline"
              sx={{ fontWeight: 900, color: "#0f172a" }}
            >
              STATUS & CÓDIGO
            </Typography>
            <Box
              sx={{
                mt: 1,
                p: 1.25,
                borderRadius: 2,
                bgcolor: "rgba(255,255,255,0.5)",
                border: "1px solid rgba(245, 158, 11, 0.45)",
              }}
            >
              <Typography
                sx={{ fontSize: 13, fontWeight: 800, color: "#111827" }}
              >
                {currentStep.statusTitle}
              </Typography>
              <Typography sx={{ fontSize: 13, color: "#111827", mt: 0.5 }}>
                {currentStep.statusBody}
              </Typography>
            </Box>
          </Paper>

          <Paper
            elevation={0}
            sx={{
              p: 1.5,
              borderRadius: 3,
              border: "1px solid #dbe4ee",
              bgcolor: "rgba(248, 250, 252, 0.96)",
            }}
          >
            <Typography
              variant="overline"
              sx={{ fontWeight: 900, color: "#0f172a" }}
            >
              PSEUDOCÓDIGO
            </Typography>
            <Box sx={{ mt: 1 }}>
              <PseudoCode
                key={`${currentStepIndex}-${currentStep.kind}`}
                activeLines={currentStep.activeLines}
              />
            </Box>
          </Paper>
        </Paper>
      </Box>
    </Box>
  );
}
