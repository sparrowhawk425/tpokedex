import { createInterface, type Interface } from "readline";
import { stdin, stdout } from 'node:process';
import { commandExit } from "./commands/command_exit.js";
import { commandHelp } from "./commands/command_help.js";
import { PokeAPI, Pokemon } from "./http/pokeapi.js";
import { commandMap } from "./commands/command_map.js";
import { commandMapb } from "./commands/command_mapb.js";
import { commandExplore } from "./commands/command_explore.js";
import { commandCatch } from "./commands/command_catch.js";
import { commandInspect } from "./commands/command_inspect.js";
import { commandPokedex } from "./commands/command_pokedex.js";

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
    readLine: Interface;
    commands: Record<string, CLICommand>;
    pokeApi: PokeAPI;
    nextUrl: string | null;
    prevUrl: string | null;
    pokedex: Record<string, Pokemon>;
};

function getCommands(): Record<string, CLICommand> {
    return {
        exit: {
            name: "exit",
            description: "Exits the Pokedex",
            callback: commandExit
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp
        },
        map: {
            name: "map",
            description: "Displays locations from the Pokeworld. Each call displays the next 20 locations",
            callback: commandMap
        },
        mapb: {
            name: "mapb",
            description: "Displays the previous 20 locations",
            callback: commandMapb
        },
        explore: {
            name: "explore",
            description: "Displays list of Pokemon found in location. Location name required as command argument",
            callback: commandExplore
        },
        catch: {
            name: "catch",
            description: "Attempts to catch a Pokemon and add it to the Pokedex. Pokemon name required as command argument",
            callback: commandCatch
        },
        inspect: {
            name: "inspect",
            description: "Displays information about Pokemon that have been added to the Pokedex. Pokemon name required as command argument",
            callback: commandInspect
        },
        pokedex: {
            name: "pokedex",
            description: "Lists all Pokemon currently stored in your Pokedex",
            callback: commandPokedex
        }
    }
}

export function initState(): State {

    const rl = createInterface({
        input: stdin,
        output: stdout,
        prompt: "Pokedex > "
    });
    return {
        readLine: rl,
        commands: getCommands(),
        pokeApi: new PokeAPI(),
        nextUrl: null,
        prevUrl: null,
        pokedex: {}
    };
}