// __tests__/uploadEvent.test.jsx
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import axios from "axios";
import { useRouter } from "next/router";
import { toast } from "react-toastify";
import UploadEvent from "../app/upcoming-events/page";

// Mock dependencies
jest.mock("axios");
jest.mock("next/router", () => ({
  useRouter: jest.fn(),
}));
jest.mock("react-toastify", () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
  },
}));

describe("Upload Event", () => {
  let push;

  beforeEach(() => {
    push = jest.fn();
    useRouter.mockImplementation(() => ({ push }));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("TS_EA_Upload_001: Enter event name & event date", async () => {
    render(<UploadEvent />);

    fireEvent.change(screen.getByPlaceholderText("Event Name"), {
      target: { value: "Test Event" },
    });
    fireEvent.change(screen.getByLabelText("Event Date *"), {
      target: { value: "2024-07-04" },
    });
    fireEvent.click(screen.getByText("Upload Event"));

    await waitFor(() => {
      expect(toast.success).toHaveBeenCalledWith("Event added successfully 👍");
      expect(push).toHaveBeenCalledWith("/upcoming-events");
    });
  });

  test("TS_EA_Upload_002: Enter event name without event date", async () => {
    render(<UploadEvent />);

    fireEvent.change(screen.getByPlaceholderText("Event Name"), {
      target: { value: "Test Event" },
    });
    fireEvent.click(screen.getByText("Upload Event"));

    await waitFor(() => {
      expect(screen.getByLabelText("Event Date *")).toBeInvalid();
    });
  });

  test("TS_EA_Upload_003: Select event date without event name", async () => {
    render(<UploadEvent />);

    fireEvent.change(screen.getByLabelText("Event Date *"), {
      target: { value: "2024-07-04" },
    });
    fireEvent.click(screen.getByText("Upload Event"));

    await waitFor(() => {
      expect(screen.getByPlaceholderText("Event Name")).toBeInvalid();
    });
  });

  test("TS_EA_Upload_004: Don't select event date and leave event name empty", async () => {
    render(<UploadEvent />);

    fireEvent.click(screen.getByText("Upload Event"));

    await waitFor(() => {
      expect(screen.getByPlaceholderText("Event Name")).toBeInvalid();
      expect(screen.getByLabelText("Event Date *")).toBeInvalid();
    });
  });
});
