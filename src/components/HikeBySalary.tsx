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
  newSalary: string;
}

export default function HikeBySalary() {
  const [form, setForm] = useState<FormState>({
    currentSalary: "",
    newSalary: "",
  });
  const [result, setResult] = useState<number | null>(null);

  const currentSalaryNum = parseFloat(form.currentSalary);
  const newSalaryNum = parseFloat(form.newSalary);

  const isValid =
    form.currentSalary !== "" &&
    form.newSalary !== "" &&
    !isNaN(currentSalaryNum) &&
    !isNaN(newSalaryNum) &&
    currentSalaryNum > 0 &&
    newSalaryNum > 0 &&
    newSalaryNum > currentSalaryNum;

  const handleCalculate = () => {
    const hikePercentage =
      ((newSalaryNum - currentSalaryNum) / currentSalaryNum) * 100;
    setResult(hikePercentage);
  };

  const handleClear = () => {
    setForm({ currentSalary: "", newSalary: "" });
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
        label="New Salary"
        type="number"
        value={form.newSalary}
        onChange={(e) => {
          setForm((prev) => ({ ...prev, newSalary: e.target.value }));
          setResult(null);
        }}
        slotProps={{ htmlInput: { min: 0 } }}
        fullWidth
        variant="outlined"
        helperText="Must be greater than current salary"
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
          sx={{ bgcolor: "success.50", borderColor: "success.main" }}
        >
          <CardContent sx={{ textAlign: "center", py: 2.5 }}>
            <Typography
              variant="body2"
              sx={{ color: "text.secondary" }}
              gutterBottom
            >
              Hike Percentage
            </Typography>
            <Typography
              variant="h4"
              sx={{ color: "success.dark", fontWeight: 700 }}
            >
              {result.toFixed(2)}%
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary", mt: 1 }}>
              From ₹{currentSalaryNum.toFixed(2)} to ₹{newSalaryNum.toFixed(2)}
            </Typography>
          </CardContent>
        </Card>
      )}
    </Box>
  );
}
