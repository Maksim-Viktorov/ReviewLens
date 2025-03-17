import { render, screen, test, expect } from "@testing-library/react";
import SentimentWheel from "../components/SentimentWheel";

test("renders sentiment score correctly", async () => {
  render(<SentimentWheel percentage={85} />);
  const textElement = await screen.get('85%');
  expect(textElement).toEqual('85%');
});