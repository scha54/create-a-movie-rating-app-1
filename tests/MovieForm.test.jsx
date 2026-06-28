import React from "react";
import { render, screen, fireEvent } from "../test-utils/custom-render.jsx";
import { expect, describe, it, vi } from "vitest";
import MovieForm from "../src/components/MovieForm.jsx";

const mockMovie = {
  id: 10,
  name: "Interstellar",
  description: "A team of explorers travel through a wormhole in space.",
  imageUrl: "https://example.com/interstellar.jpg",
  genres: ["Sci-Fi", "Drama"],
  inTheaters: true
};

describe("MovieForm Component", () => {
  it("should render empty form fields in add mode", () => {
    render(<MovieForm movie={null} onSave={() => {}} onCancel={() => {}} />);
    
    expect(screen.getByLabelText("Movie Name")).toHaveValue("");
    expect(screen.getByLabelText("Description")).toHaveValue("");
    expect(screen.getByLabelText("Image URL")).toHaveValue("");
    expect(screen.getByLabelText("Currently playing in theaters")).not.toBeChecked();
  });

  it("should render populated form fields in edit mode", () => {
    render(<MovieForm movie={mockMovie} onSave={() => {}} onCancel={() => {}} />);
    
    expect(screen.getByLabelText("Movie Name")).toHaveValue("Interstellar");
    expect(screen.getByLabelText("Description")).toHaveValue("A team of explorers travel through a wormhole in space.");
    expect(screen.getByLabelText("Image URL")).toHaveValue("https://example.com/interstellar.jpg");
    expect(screen.getByLabelText("Currently playing in theaters")).toBeChecked();
    
    // Check that genres checkboxes are correctly checked
    const sciFiCheckbox = screen.getByLabelText("Sci-Fi");
    const dramaCheckbox = screen.getByLabelText("Drama");
    const actionCheckbox = screen.getByLabelText("Action");
    
    expect(sciFiCheckbox).toBeChecked();
    expect(dramaCheckbox).toBeChecked();
    expect(actionCheckbox).not.toBeChecked();
  });

  it("should handle form submission and extract FormData correctly", () => {
    const handleSave = vi.fn();
    render(<MovieForm movie={null} onSave={handleSave} onCancel={() => {}} />);
    
    // Fill in uncontrolled inputs
    fireEvent.change(screen.getByLabelText("Movie Name"), { target: { value: "Inception" } });
    fireEvent.change(screen.getByLabelText("Description"), { target: { value: "A dream within a dream" } });
    fireEvent.change(screen.getByLabelText("Image URL"), { target: { value: "https://example.com/inception.jpg" } });
    
    // Check some genres
    fireEvent.click(screen.getByLabelText("Sci-Fi"));
    fireEvent.click(screen.getByLabelText("Thriller"));
    
    // Check in theaters
    fireEvent.click(screen.getByLabelText("Currently playing in theaters"));
    
    // Submit form
    fireEvent.submit(screen.getByRole("button", { name: "Add Movie" }));
    
    expect(handleSave).toHaveBeenCalledTimes(1);
    expect(handleSave).toHaveBeenCalledWith({
      name: "Inception",
      description: "A dream within a dream",
      imageUrl: "https://example.com/inception.jpg",
      genres: ["Sci-Fi", "Thriller"],
      inTheaters: true
    });
  });

  it("should fire onCancel when clicking Cancel button", () => {
    const handleCancel = vi.fn();
    render(<MovieForm movie={null} onSave={() => {}} onCancel={handleCancel} />);
    
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(handleCancel).toHaveBeenCalledTimes(1);
  });

  it("should show validation error for empty name field and prevent onSave", () => {
    const handleSave = vi.fn();
    render(<MovieForm movie={null} onSave={handleSave} onCancel={() => {}} />);
    
    // Select a genre so that part is valid
    fireEvent.click(screen.getByLabelText("Action"));
    
    // Submit with empty name
    fireEvent.submit(screen.getByRole("button", { name: "Add Movie" }));
    
    expect(screen.getByText("Movie name is required.")).toBeInTheDocument();
    expect(handleSave).not.toHaveBeenCalled();
  });

  it("should show validation error for empty genres field and prevent onSave", () => {
    const handleSave = vi.fn();
    render(<MovieForm movie={null} onSave={handleSave} onCancel={() => {}} />);
    
    // Fill in name
    fireEvent.change(screen.getByLabelText("Movie Name"), { target: { value: "Interstellar" } });
    
    // Submit without selecting genres
    fireEvent.submit(screen.getByRole("button", { name: "Add Movie" }));
    
    expect(screen.getByText("At least one genre must be selected.")).toBeInTheDocument();
    expect(handleSave).not.toHaveBeenCalled();
  });

  it("should clear validation errors when user corrects inputs", () => {
    const handleSave = vi.fn();
    render(<MovieForm movie={null} onSave={handleSave} onCancel={() => {}} />);
    
    // Trigger errors
    fireEvent.submit(screen.getByRole("button", { name: "Add Movie" }));
    expect(screen.getByText("Movie name is required.")).toBeInTheDocument();
    expect(screen.getByText("At least one genre must be selected.")).toBeInTheDocument();
    
    // Type in name to correct it
    fireEvent.change(screen.getByLabelText("Movie Name"), { target: { value: "A" } });
    expect(screen.queryByText("Movie name is required.")).not.toBeInTheDocument();
    
    // Check a genre to correct it
    fireEvent.click(screen.getByLabelText("Comedy"));
    expect(screen.queryByText("At least one genre must be selected.")).not.toBeInTheDocument();
  });
});
