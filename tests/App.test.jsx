import { render, screen, fireEvent, waitFor } from "../test-utils/custom-render.jsx";
import { expect, describe, it, vi, beforeEach } from "vitest";
import App from "../src/App.jsx";
import { fetchMovies } from "../src/services/movies-service";

const mockMovies = [
  {
    id: 1,
    name: "The Godfather",
    description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
    image: "https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UY1982_.jpg",
    rating: 4,
    genres: ["Crime", "Drama"],
    inTheaters: false,
  },
  {
    id: 2,
    name: "Unrated Movie Without Image",
    description: "No rating, no image",
    image: "",
    rating: null,
    genres: ["Drama"],
    inTheaters: false,
  },
  {
    id: 3,
    name: "Now Playing Movie",
    description: "Currently in theaters",
    image: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_FMjpg_UY2048_.jpg",
    rating: 3,
    genres: ["Action"],
    inTheaters: true,
  }
];

vi.mock("../src/services/movies-service", () => ({
  fetchMovies: vi.fn(),
}));

describe("Movie App", () => {
  beforeEach(() => {
    vi.mocked(fetchMovies).mockImplementation(() =>
      Promise.resolve(JSON.parse(JSON.stringify(mockMovies)))
    );
  });

  it("should render the main app component", async () => {
    render(<App />);
    expect(await screen.findByText("The Godfather")).toBeInTheDocument();
  });

  it("should display movie rating number inside the star icon for rated movies", async () => {
    render(<App />);
    await screen.findByText("The Godfather");
    const ratingBadges = screen.getAllByText("4");
    expect(ratingBadges.length).toBeGreaterThan(0);
  });

  it("should display a dash (-) for unrated movies", async () => {
    render(<App />);
    await screen.findByText("The Godfather");
    const dashBadges = screen.getAllByText("-");
    expect(dashBadges.length).toBeGreaterThan(0);
  });

  it("should display 'Now Playing' badge for movies in theaters", async () => {
    render(<App />);
    await screen.findByText("The Godfather");
    const badges = screen.getAllByText("Now Playing");
    expect(badges.length).toBeGreaterThan(0);
    expect(badges[0]).toBeInTheDocument();
  });

  it("should display 'No image' placeholder for movies without image", async () => {
    render(<App />);
    await screen.findByText("The Godfather");
    const placeholder = screen.getByText("No image");
    expect(placeholder).toBeInTheDocument();
  });

  it("should open and close the modal when clicking Add Movie and Cancel", async () => {
    render(<App />);
    await screen.findByText("The Godfather");
    
    expect(screen.queryByLabelText("Movie Name")).not.toBeInTheDocument();
    
    fireEvent.click(screen.getByRole("button", { name: "Add Movie" }));
    expect(screen.getByLabelText("Movie Name")).toBeInTheDocument();
    
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(screen.queryByLabelText("Movie Name")).not.toBeInTheDocument();
  });

  it("should add a new movie to the list", async () => {
    render(<App />);
    await screen.findByText("The Godfather");
    
    fireEvent.click(screen.getByRole("button", { name: "Add Movie" }));
    
    fireEvent.change(screen.getByLabelText("Movie Name"), { target: { value: "Inception" } });
    fireEvent.change(screen.getByLabelText("Description"), { target: { value: "A dream within a dream" } });
    fireEvent.click(screen.getByLabelText("Action"));
    
    fireEvent.submit(screen.getByRole("button", { name: "Add Movie" }));
    
    expect(screen.queryByLabelText("Movie Name")).not.toBeInTheDocument();
    
    expect(screen.getByText("Inception")).toBeInTheDocument();
    expect(screen.getByText("A dream within a dream")).toBeInTheDocument();
  });

  it("should edit a movie and update the list", async () => {
    render(<App />);
    await screen.findByText("The Godfather");
    
    const editButtons = screen.getAllByRole("button", { name: "Edit" });
    fireEvent.click(editButtons[0]);
    
    expect(screen.getByLabelText("Movie Name")).toHaveValue("The Godfather");
    
    fireEvent.change(screen.getByLabelText("Movie Name"), { target: { value: "The Godfather Part I" } });
    
    fireEvent.submit(screen.getByRole("button", { name: "Save Changes" }));
    
    expect(screen.getByText("The Godfather Part I")).toBeInTheDocument();
    expect(screen.queryByText("The Godfather")).not.toBeInTheDocument();
  });

  it("should remove a movie from the list", async () => {
    render(<App />);
    await screen.findByText("The Godfather");
    
    expect(screen.getByText("The Godfather")).toBeInTheDocument();
    
    const removeButtons = screen.getAllByRole("button", { name: "Remove" });
    fireEvent.click(removeButtons[0]);
    
    expect(screen.queryByText("The Godfather")).not.toBeInTheDocument();
  });

  it("should update movie rating when clicking star icons", async () => {
    render(<App />);
    await screen.findByText("The Godfather");
    
    const stars = screen.getAllByRole("button", { name: "Rate 5 stars" });
    fireEvent.click(stars[0]);
    
    const badges = screen.getAllByText("5");
    expect(badges.length).toBeGreaterThan(0);
  });

  it("should clear all ratings when clicking Remove Ratings button", async () => {
    render(<App />);
    await screen.findByText("The Godfather");
    
    fireEvent.click(screen.getByRole("button", { name: "Remove Ratings" }));
    
    const dashBadges = screen.getAllByText("-");
    expect(dashBadges.length).toBeGreaterThanOrEqual(3);
  });

  it("should display initial total movies and average rating in the header", async () => {
    render(<App />);
    await screen.findByText("The Godfather");
    expect(screen.getByTestId("total-movies")).toHaveTextContent("3");
    expect(screen.getByTestId("avg-rating")).toHaveTextContent("3.5");
  });

  it("should update statistics when a movie is added", async () => {
    render(<App />);
    await screen.findByText("The Godfather");
    expect(screen.getByTestId("total-movies")).toHaveTextContent("3");
    expect(screen.getByTestId("avg-rating")).toHaveTextContent("3.5");

    fireEvent.click(screen.getByRole("button", { name: "Add Movie" }));
    fireEvent.change(screen.getByLabelText("Movie Name"), { target: { value: "Inception" } });
    fireEvent.change(screen.getByLabelText("Description"), { target: { value: "A dream within a dream" } });
    fireEvent.click(screen.getByLabelText("Action"));
    fireEvent.submit(screen.getByRole("button", { name: "Add Movie" }));

    expect(screen.getByTestId("total-movies")).toHaveTextContent("4");
    expect(screen.getByTestId("avg-rating")).toHaveTextContent("3.5");
  });

  it("should update statistics when a rating changes", async () => {
    render(<App />);
    await screen.findByText("The Godfather");
    const stars = screen.getAllByRole("button", { name: "Rate 5 stars" });
    fireEvent.click(stars[0]);

    expect(screen.getByTestId("avg-rating")).toHaveTextContent("4.0");
  });

  it("should update statistics when a movie is removed", async () => {
    render(<App />);
    await screen.findByText("The Godfather");
    const removeButtons = screen.getAllByRole("button", { name: "Remove" });
    fireEvent.click(removeButtons[0]);

    expect(screen.getByTestId("total-movies")).toHaveTextContent("2");
    expect(screen.getByTestId("avg-rating")).toHaveTextContent("3.0");
  });

  it("should display N/A for average rating when no movies have ratings", async () => {
    render(<App />);
    await screen.findByText("The Godfather");
    fireEvent.click(screen.getByRole("button", { name: "Remove Ratings" }));

    expect(screen.getByTestId("total-movies")).toHaveTextContent("3");
    expect(screen.getByTestId("avg-rating")).toHaveTextContent("N/A");
  });

  // --- New Tests for Async Loading & UX Polish ---

  it("should display a loading placeholder while data is being fetched", async () => {
    let resolveMovies;
    const pendingPromise = new Promise((resolve) => {
      resolveMovies = resolve;
    });
    vi.mocked(fetchMovies).mockImplementationOnce(() => pendingPromise);

    render(<App />);

    // Skeletons should be displayed
    const skeletons = screen.getAllByTestId("movie-skeleton");
    expect(skeletons.length).toBeGreaterThan(0);
    expect(screen.queryByText("The Godfather")).not.toBeInTheDocument();

    // Now resolve the promise
    resolveMovies(mockMovies);

    // After resolving, loading should disappear and the movies should display
    expect(await screen.findByText("The Godfather")).toBeInTheDocument();
    expect(screen.queryByTestId("movie-skeleton")).not.toBeInTheDocument();
  });

  it("should auto-focus the name input field when the modal opens", async () => {
    render(<App />);
    await screen.findByText("The Godfather");

    fireEvent.click(screen.getByRole("button", { name: "Add Movie" }));

    const nameInput = screen.getByLabelText("Movie Name");
    expect(nameInput).toHaveFocus();
  });

  it("should close the modal when pressing the Escape key", async () => {
    render(<App />);
    await screen.findByText("The Godfather");

    fireEvent.click(screen.getByRole("button", { name: "Add Movie" }));
    expect(screen.getByLabelText("Movie Name")).toBeInTheDocument();

    // Press Escape key
    fireEvent.keyDown(window, { key: "Escape", code: "Escape" });

    // The modal should close
    expect(screen.queryByLabelText("Movie Name")).not.toBeInTheDocument();
  });

  it("should close the modal when clicking outside (on the backdrop)", async () => {
    render(<App />);
    await screen.findByText("The Godfather");

    fireEvent.click(screen.getByRole("button", { name: "Add Movie" }));
    expect(screen.getByLabelText("Movie Name")).toBeInTheDocument();

    // Click on the backdrop wrapper
    const backdrop = screen.getByTestId("modal-backdrop");
    fireEvent.click(backdrop);

    // The modal should close
    expect(screen.queryByLabelText("Movie Name")).not.toBeInTheDocument();
  });

  it("should not close the modal when clicking inside the modal content", async () => {
    render(<App />);
    await screen.findByText("The Godfather");

    fireEvent.click(screen.getByRole("button", { name: "Add Movie" }));
    expect(screen.getByLabelText("Movie Name")).toBeInTheDocument();

    // Click inside the form (e.g. on the Movie Name input)
    fireEvent.click(screen.getByLabelText("Movie Name"));

    // The modal should remain open
    expect(screen.getByLabelText("Movie Name")).toBeInTheDocument();
  });

  it("should navigate to the movie detail page when clicking on the title, and back when clicking the back link", async () => {
    render(<App />);
    const godfatherTitleLink = await screen.findByRole("link", { name: "The Godfather" });
    fireEvent.click(godfatherTitleLink);

    // Verify detail page elements are shown
    expect(await screen.findByText("Synopsis")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to movies" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "The Godfather", level: 1 })).toBeInTheDocument();

    // Click back link
    fireEvent.click(screen.getByRole("link", { name: "Back to movies" }));

    // Verify we are back on the homepage
    expect(await screen.findByText("Movie Rating App")).toBeInTheDocument();
    expect(screen.getByText("Total Movies:")).toBeInTheDocument();
  });
});
