import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import MswExample from "./MswExample";
describe("MswExample", () => {
  test("loads and displays greeting", async () => {
    render(<MswExample />);

    expect(screen.getByText("Loading...")).toBeInTheDocument();

    await waitFor(async () => {
      // expect(screen.getByText('Person Name: sandeep')).toBeInTheDocument()
      const el = await screen.findAllByRole("listitem");
      expect(el).toHaveLength(2);
    });
  });
  //   test("handles search", async () => {
  //     render(<MswExample />);
  //     const searchInput = screen.getByRole('searchbox')
  //     expect(searchInput).tohaveAccessibleName("searchbox");

  //     // await waitFor(async () => {
  //     //   expect(screen.getByText("Error: Failed to fetch")).toBeInTheDocument();
  //     // });
  //   });
  test("handles search", async () => {
    render(<MswExample />);

    // Wait for loading to complete
    await waitFor(() => {
      expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
    });

    // Now look for the search input
    const searchInput = screen.getByRole('searchbox');
    expect(searchInput).toHaveAccessibleName("searchbox"); // Note the capital 'H'
  });
});
