import { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
} from "@mui/material";

interface FormState {
  currentSalary: string;
  hikePercentage: string;
}

export default function HikeByPercentage() {
  const [form, setForm] = useState<FormState>({
    currentSalary: "",
    hikePercentage: "",
  });
  const [result, setResult] = useState<number | null>(null);

  const currentSalaryNum = parseFloat(form.currentSalary);
  const hikePercentageNum = parseFloat(form.hikePercentage);

  const isValid =
    form.currentSalary !== "" &&
    form.hikePercentage !== "" &&
    !isNaN(currentSalaryNum) &&
    !isNaN(hikePercentageNum) &&
    currentSalaryNum > 0 &&
    hikePercentageNum > 0;

  const handleCalculate = () => {
    const newSalary =
      currentSalaryNum + (currentSalaryNum * hikePercentageNum) / 100;
    setResult(newSalary);
  };

  const handleClear = () => {
    setForm({ currentSalary: "", hikePercentage: "" });
    setResult(null);
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5, mt: 2 }}>
      <TextField
        label="Current Salary"
        type="number"
        value={form.currentSalary}
        onChange={(e) => {
          setForm((prev) => ({ ...prev, currentSalary: e.target.value }));
          setResult(null);
        }}
        slotProps={{ htmlInput: { min: 0 } }}
        fullWidth
        variant="outlined"
        helperText="Enter a positive value"
      />
      <TextField
        label="Hike Percentage (%)"
        type="number"
        value={form.hikePercentage}
        onChange={(e) => {
          setForm((prev) => ({ ...prev, hikePercentage: e.target.value }));
          setResult(null);
        }}
        slotProps={{ htmlInput: { min: 0 } }}
        fullWidth
        variant="outlined"
        helperText="Enter a positive value"
      />

      <Box sx={{ display: "flex", gap: 2 }}>
        <Button
          variant="contained"
          onClick={handleCalculate}
          disabled={!isValid}
          sx={{ flex: 1 }}
        >
          Calculate
        </Button>
        <Button
          variant="outlined"
          color="secondary"
          onClick={handleClear}
          sx={{ flex: 1 }}
        >
          Clear
        </Button>
      </Box>

      {result !== null && (
        <Card
          variant="outlined"
          sx={{ bgcolor: "primary.50", borderColor: "primary.main" }}
        >
          <CardContent sx={{ textAlign: "center", py: 2.5 }}>
            <Typography
              variant="body2"
              sx={{ color: "text.secondary" }}
              gutterBottom
            >
              New Salary
            </Typography>
            <Typography
              variant="h4"
              sx={{ color: "primary.main", fontWeight: 700 }}
            >
              ₹{result.toFixed(2)}
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary", mt: 1 }}>
              After {hikePercentageNum.toFixed(2)}% hike on ₹
              {currentSalaryNum.toFixed(2)}
            </Typography>
          </CardContent>
        </Card>
      )}
    </Box>
  );
}
