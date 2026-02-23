const { StatusCodes } = require("http-status-codes");
const { AirplaneRepository } = require("../repositories/");
const AppError = require("../utils/errors/app_error");

const airplaneRepository = new AirplaneRepository();

async function createAirplane(data) {
  try {
    const airplane = await airplaneRepository.create(data);
    return airplane;
  } catch (error) {
    if (error.name === "SequelizeValidationError") {
      let explanation = [];
      error.errors.forEach((err) => {
        explanation.push(err.message);
      });
      console.log(explanation);
      throw new AppError(explanation, StatusCodes.BAD_REQUEST);
    }
    throw new AppError(explanation, StatusCodes.BAD_REQUEST);
  }
}

async function getAirplanes() {
  try {
    const airplanes = await airplaneRepository.getAll();
    console.log(`Airplanes: `, airplanes);
    return airplanes;
  } catch (error) {
    throw new AppError(
      `Couldn't fetch all airplanes`,
      StatusCodes.INTERNAL_SERVER_ERROR,
    );
  }
}

async function getAirplane(airplaneId) {
  try {
    const airplane = await airplaneRepository.get(airplaneId);
    console.log(`Airplanes: `, airplane);
    return airplane;
  } catch (error) {
    if (error.statusCode === StatusCodes.NOT_FOUND) {
      throw new AppError(
        "The airplane you requested does not exist",
        error.statusCode,
      );
    }
    throw new AppError("Cannot fetch airplane");
  }
}

async function deleteAirplane(airplaneId) {
  try {
    const airplane = await airplaneRepository.destroy(airplaneId);
    console.log(`Airplane deleted (inside service): `, airplane);
    return airplane;
  } catch (error) {
    if (error.statusCode === StatusCodes.NOT_FOUND) {
      throw new AppError("The airplane doesn't exist ?", error.statusCode);
    }
    throw new AppError("Couldn't delete airplane");
  }
}

async function updateAirplane(airplaneId, changes) {
  try {
    const airplane = await airplaneRepository.update(airplaneId, changes);
    console.log(`Airplane updated : `, airplane);
    return airplane;
  } catch (error) {
    if (error.statusCode === StatusCodes.NOT_FOUND) {
      throw new AppError("The airplane doesn't exist ?", error.statusCode);
    }
    throw new AppError("Couldn't delete airplane");
  }
}

module.exports = {
  createAirplane,
  getAirplanes,
  getAirplane,
  deleteAirplane,
  updateAirplane,
};
