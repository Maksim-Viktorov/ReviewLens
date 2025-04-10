/*import { render, screen } from '@testing-library/react';
import { expect, test } from "@jest/globals";
import '@testing-library/jest-dom';
import FeatureTable from '../components/Table';

test('renders liked and disliked features correctly when liked features are more or equal', () => {
  const likedFeatures = ['Feature 1', 'Feature 2'];
  const dislikedFeatures = ['Disliked 1'];

  render(<FeatureTable likedFeatures={likedFeatures} dislikedFeatures={dislikedFeatures} />);

  likedFeatures.forEach((feature, index) => {
    expect(screen.getByTestId(`liked-feature-${index}`)).toBeInTheDocument();
    expect(screen.getByTestId(`liked-feature-${index}`)).toHaveTextContent(feature);
  });

  dislikedFeatures.forEach((feature, index) => {
    expect(screen.getByTestId(`disliked-feature-${index}`)).toBeInTheDocument();
    expect(screen.getByTestId(`disliked-feature-${index}`)).toHaveTextContent(feature);
  });
});

test('renders liked and disliked features correctly when disliked features are more', () => {
  const likedFeatures = ['Feature 1'];
  const dislikedFeatures = ['Disliked 1', 'Disliked 2'];

  render(<FeatureTable likedFeatures={likedFeatures} dislikedFeatures={dislikedFeatures} />);

  likedFeatures.forEach((feature, index) => {
    expect(screen.getByTestId(`liked-feature-${index}`)).toBeInTheDocument();
    expect(screen.getByTestId(`liked-feature-${index}`)).toHaveTextContent(feature);
  });

  dislikedFeatures.forEach((feature, index) => {
    expect(screen.getByTestId(`disliked-feature-${index}`)).toBeInTheDocument();
    expect(screen.getByTestId(`disliked-feature-${index}`)).toHaveTextContent(feature);
  });
}); */