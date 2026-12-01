// Tests del servicio (reglas 1-4 y 8), con el repositorio y el reloj simulados.
// Los casos están en la Tabla 6 del enunciado.
jest.mock("../../src/repositories/votes.repository");
jest.mock("../../src/utils/clock");

const repository = require("../../src/repositories/votes.repository");
const clock = require("../../src/utils/clock");
const service = require("../../src/services/election.service");

describe("Election service", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // clearAllMocks borra las llamadas, pero NO los mockReturnValue:
    // conviene dejar aquí el estado de partida de cada mock.
    repository.hasVoted.mockReturnValue(false);
    // Hora por defecto: colegios abiertos. Cambiadla en los tests que lo necesiten.
    clock.now.mockReturnValue(new Date("2026-12-06T12:00:00+01:00"));
  });

  test.todo("escribid aquí vuestros tests");
  test("DNI no válido", () => {
    expect(() => service.vote({ dni: "00000000X", candidateId: "latxa" }).toThrow("Invalid DNI"));
    expect(repository.save).not.toHaveBeenCalled();
  });
  test("09:00 en punto", () => {
    clock.now.mockReturnValue(new Date("2026-12-06T09:00:00+01:00")); 
    expect(() => service.vote({ dni: "12345678Z", candidateId: "latxa" }).toEqual({ message: "Vote registered", candidateId: "latxa" }));
  });
  test("20:00 en punto", () => {
    clock.now.mockReturnValue(new Date("2026-12-06T20:00:00+01:00")); 
    expect(() => service.vote({ dni: "12345678Z", candidateId: "latxa" }).toThrow("Voting is closed "));
  });
  test("Antes de las 09:00", () => {
    clock.now.mockReturnValue(new Date("2026-12-06T08:59:59+01:00")); 
    expect(() => service.vote({ dni: "12345678Z", candidateId: "latxa" }).toThrow("Voting is closed "));
  });
  test("Candidatura desconocida", () => {
    expect(() => service.vote({ dni: "12345678Z", candidateId: "perplexity" }).toThrow("Unknown candidate"));
    expect(repository.save).not.toHaveBeenCalled();
  });
  test("Voto en blanco", () => {
    expect(() => service.vote({ dni: "12345678Z", candidateId: "" }).toEqual({ message: "Vote registered", candidateId: "" }));
    expect(repository.save).toHaveBeenCalledWith("12345678Z");
    expect(repository.save).toHaveBeenCalledWith("");
  });
});
