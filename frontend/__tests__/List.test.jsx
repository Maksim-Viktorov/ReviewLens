import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { expect, test } from "@jest/globals";
import FeatureList from '../src/components/List';

test('renders liked and disliked features correctly', () => {
    const likedFeatures = ['Feature 1', 'Feature 2'];
    const dislikedFeatures = ['Disliked 1', 'Disliked 2'];

    render(<FeatureList likedFeatures={likedFeatures} dislikedFeatures={dislikedFeatures} />);

    likedFeatures.forEach((feature, index) => {
        const likedFeatureElement = screen.getByTestId(`liked-feature-${index}`);
        expect(likedFeatureElement).toBeInTheDocument();
        expect(likedFeatureElement).toHaveTextContent(feature);
    });

    dislikedFeatures.forEach((feature, index) => {
        const dislikedFeatureElement = screen.getByTestId(`disliked-feature-${index}`);
        expect(dislikedFeatureElement).toBeInTheDocument();
        expect(dislikedFeatureElement).toHaveTextContent(feature);
    });
});