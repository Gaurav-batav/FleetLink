


// THIS FILE AI GENERETED, I HAVE NO EXPERIANCE ABOUT TESTING

import { jest } from "@jest/globals";

// mock Booking.js
jest.unstable_mockModule("../model/Booking.js", () => {
  const BookingMock = jest.fn((data) => ({
    ...data,
    save: jest.fn().mockImplementation(() =>
      Promise.resolve({ _id: "b123", ...data })
    ),
  }));
  BookingMock.findOne = jest.fn();
  BookingMock.find = jest.fn();
  return { default: BookingMock };
});

// mock Vehicle.js
jest.unstable_mockModule("../model/Vehicle.js", () => ({
  default: {
    findById: jest.fn(),
    find: jest.fn(),
  },
}));

// import mocks first
const Booking = (await import("../model/Booking.js")).default;
const Vehicle = (await import("../model/Vehicle.js")).default;

// then import controllers
const { bookVehicle } = await import("../controller/bookingController.js");
const { getAvailableVehicles } = await import(
  "../controller/vehicleController.js"
);

// helper to mock res
const mockResponse = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

describe("Booking Controller", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("❌ should fail if required fields missing in booking", async () => {
    const req = { body: {} };
    const res = mockResponse();

    await bookVehicle(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: "All fields are required" });
  });

  test("❌ should return 404 if vehicle not found", async () => {
    const req = {
      body: {
        vehicleId: "123",
        fromPincode: "1001",
        toPincode: "1002",
        startTime: Date.now(),
        customerId: "c1",
      },
    };
    const res = mockResponse();

    Vehicle.findById.mockResolvedValue(null);

    await bookVehicle(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ error: "Vehicle not found" });
  });

  test("❌ should return 409 if booking conflict exists", async () => {
    const req = {
      body: {
        vehicleId: "123",
        fromPincode: "1001",
        toPincode: "1002",
        startTime: Date.now(),
        customerId: "c1",
      },
    };
    const res = mockResponse();

    Vehicle.findById.mockResolvedValue({ _id: "123", name: "Truck" });
    Booking.findOne.mockResolvedValue({ _id: "b1" }); // conflict

    await bookVehicle(req, res);

    expect(res.status).toHaveBeenCalledWith(409);
    expect(res.json).toHaveBeenCalledWith({
      error: "Vehicle already booked in this time",
    });
  });

  test("✅ should create booking if no conflict", async () => {
    const req = {
      body: {
        vehicleId: "123",
        fromPincode: "1001",
        toPincode: "1005",
        startTime: Date.now(),
        customerId: "c1",
      },
    };
    const res = mockResponse();

    Vehicle.findById.mockResolvedValue({ _id: "123", name: "Truck" });
    Booking.findOne.mockResolvedValue(null);

    await bookVehicle(req, res);

    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({ vehicleId: "123", customerId: "c1" })
    );
  });
});

describe("Vehicle Controller", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("❌ should fail if query params missing", async () => {
    const req = { query: {} };
    const res = mockResponse();

    await getAvailableVehicles(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      error: "Missing query parameters",
    });
  });

  test("✅ should return available vehicles", async () => {
    const req = {
      query: {
        capacityRequired: 500,
        fromPincode: "1000",
        toPincode: "2000",
        startTime: "2025-09-01T10:00",
      },
    };
    const res = mockResponse();

    Vehicle.find.mockResolvedValue([
      {
        _id: "v1",
        name: "Mini Truck",
        capacityKg: 1000,
        toObject: () => ({ _id: "v1", name: "Mini Truck", capacityKg: 1000 }),
      },
    ]);
    Booking.find.mockResolvedValue([]); // no conflict

    await getAvailableVehicles(req, res);

    expect(res.json).toHaveBeenCalledWith([
      expect.objectContaining({
        _id: "v1",
        name: "Mini Truck",
        estimatedRideDurationHours: expect.any(Number),
      }),
    ]);
  });
});
