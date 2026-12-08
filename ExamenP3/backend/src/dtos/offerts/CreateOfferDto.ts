export class CreateOfferDto{
  private constructor(
    public readonly name: string,
    public readonly discountPercentage: number) {}

  static create(input: unknown): [string?, CreateOfferDto?] {
    if (!input || typeof input !== "object" || Array.isArray(input)) {
      return ["El cuerpo de la peticion debe ser un objeto valido"];
    }

    const { name, discountPercentage } = input as Record<string, unknown>;

    if (typeof name !== "string") {
      return ["El campo name es obligatorio y debe ser texto"];
    }

    const trimmedName = name.trim();
    if (trimmedName.length < 1 || trimmedName.length > 255) {
      return ["El campo name debe tener entre 1 y 255 caracteres"];
    }

    if (
      typeof discountPercentage !== "number" ||
      !Number.isInteger(discountPercentage) ||
      discountPercentage < 1 ||
      discountPercentage > 100
    ) {
      return ["El campo discountPercentage debe ser un numero entero entre 1 y 100"];
    }

    return [undefined, new CreateOfferDto(trimmedName, discountPercentage)];
  }
}

