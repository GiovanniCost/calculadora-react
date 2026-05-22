import { useState } from "react";
import Input from "./components/Input";
import Button from "./components/Button";
import { Container, Content, Row } from "./style";
import GlobalStyle from "./globalStyle";

const App = () => {
  const [displayValue, setDysplayValue] = useState("0");
  const [firstNumber, setFirstNumber] = useState("0");
  const [operation, setOperation] = useState("");

  const AddNumber = (character) => {
    setDysplayValue((prev) => `${prev === "0" ? "" : prev}${character}`);
  };

  const handleOnClear = () => {
    setDysplayValue("0");
  };

  const handleAddDecimal = () => {
    if (!displayValue.includes(".")) {
      setDysplayValue((prev) => `${prev}.`);
    }
  };

  const handleBackspace = () => {
    setDysplayValue((prev) => {
      if (prev === "0") return "0";
      const newDisplayValue = prev.slice(0, -1);
      return newDisplayValue === "" ? "0" : newDisplayValue;
    });
  };

  const handleSumNumbers = () => {
    if (firstNumber === "0") {
      setFirstNumber(displayValue);
      setDysplayValue("0");
      setOperation("+");
    }
  };

  const dealingSubtractionNumbers = () => {
    if (firstNumber === "0") {
      setFirstNumber(displayValue);
      setDysplayValue("0");
      setOperation("-");
    }
  };

  const dealingMultiplicationNumbers = () => {
    if (firstNumber === "0") {
      setFirstNumber(displayValue);
      setDysplayValue("0");
      setOperation("x");
    }
  };

  const dealingDivisionNumbers = () => {
    if (firstNumber === "0") {
      setFirstNumber(displayValue);
      setDysplayValue("0");
      setOperation("/");
    }
  };

  const dealingPercentagesNumbers = () => {
    if (firstNumber === "0") {
      setFirstNumber(displayValue);
      setDysplayValue("0");
      setOperation("%");
    }
  };

  const dealingSquareNumbers = () => {
    if (firstNumber === "0") {
      setFirstNumber(displayValue);

      setOperation("R");
    }
  };

  const handleEquals = () => {
    if (firstNumber !== "0" && operation !== "" && displayValue !== "0") {
      switch (operation) {
        case "+":
          const sum = Number(firstNumber) + Number(displayValue);
          setDysplayValue(String(sum));
          setFirstNumber("0");
          setOperation("");
          break;
        case "-":
          const subtract = Number(firstNumber) - Number(displayValue);
          setDysplayValue(String(subtract));
          setFirstNumber("0");
          setOperation("");
          break;
        case "x":
          const multiplication = Number(firstNumber) * Number(displayValue);
          setDysplayValue(String(multiplication));
          setFirstNumber("0");
          setOperation("");
          break;
        case "/":
          if (displayValue === "0") {
            setDysplayValue("Erro");
            setFirstNumber("0");
            setOperation("");
          } else {
            const division = Number(firstNumber) / Number(displayValue);
            setDysplayValue(String(division));
            setFirstNumber("0");
            setOperation("");
          }
          break;
        case "%":
          const percenteges = Number(firstNumber) * Number(displayValue / 100);
          setDysplayValue(String(percenteges));
          setFirstNumber("0");
          setOperation("");
          break;
        case "R":
          const Square = Number(firstNumber) ** 0.5;
          setDysplayValue(String(Square));
          setFirstNumber("0");
          setOperation("");
          break;
        default:
          break;
      }
    }
  };

  return (
    <Container>
      <GlobalStyle />
      <Content>
        <Input value={displayValue} />
        <Row>
          <Button label={"C"} onClick={() => handleOnClear()} />
          <Button label={"%"} onClick={() => dealingPercentagesNumbers()} />
          <Button label={"/"} onClick={() => dealingDivisionNumbers()} />
          <Button label={"x"} onClick={() => dealingMultiplicationNumbers()} />
        </Row>
        <Row>
          <Button label={7} onClick={() => AddNumber("7")} />
          <Button label={8} onClick={() => AddNumber("8")} />
          <Button label={9} onClick={() => AddNumber("9")} />
          <Button label={"+"} onClick={() => handleSumNumbers()} />
        </Row>
        <Row>
          <Button label={4} onClick={() => AddNumber("4")} />
          <Button label={5} onClick={() => AddNumber("5")} />
          <Button label={6} onClick={() => AddNumber("6")} />
          <Button label={"-"} onClick={() => dealingSubtractionNumbers()} />
        </Row>
        <Row>
          <Button label={1} onClick={() => AddNumber("1")} />
          <Button label={2} onClick={() => AddNumber("2")} />
          <Button label={3} onClick={() => AddNumber("3")} />
          <Button label={"="} onClick={() => handleEquals()} />
        </Row>
        <Row>
          <Button label={0} onClick={() => AddNumber("0")} />
          <Button label={"."} onClick={() => handleAddDecimal(".")} />
          <Button label={"<"} onClick={() => handleBackspace()} />
          <Button label={"R"} onClick={() => dealingSquareNumbers()} />
        </Row>
      </Content>
    </Container>
  );
};

export default App;
