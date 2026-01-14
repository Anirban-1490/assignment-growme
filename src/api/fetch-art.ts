import { IArtsProps } from "../type";

export async function fetchArts(signal: AbortSignal, page = 1) {
  try {
    const response = await fetch(
      `https://api.artic.edu/api/v1/artworks?page=${page}`,
      { signal }
    );
    if (!response.ok) {
      throw new Error();
    }
    const result = (await response.json()) as IArtsProps;
    return result;
  } catch (error) {
    console.log(error);
  }
}
