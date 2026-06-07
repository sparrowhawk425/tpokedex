import { State } from "../state.js";

export async function commandMap(state: State) {
    const locations = await state.pokeApi.fetchLocations(state.nextUrl ? state.nextUrl : undefined);
    state.nextUrl = locations.next;
    state.prevUrl = locations.previous;
    for (const loc of locations.results) {
        console.log(loc.name);
    }
}