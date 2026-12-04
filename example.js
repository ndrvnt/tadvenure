let data = {
  "0": {
    "description": "Open your eyes and you don't recognize the room, you see one door on the south waal, one on the east wall and a alst in the weast wall.<br> Apparentally nothiung more there is in the room",
    "exit": {
      "S": "1",
      "E": "2",
      "W": "3"
    }
  },
  "1": {
    "description": "The room is more comfortable; on the walls, there is a <b>picture</b> that looks like a sheet of paper framed.<br><br>On the floor beneath the picture, there is a sealed plastic <b>bottle</b> of water.",
    "exit": { "N": "0" },
    "object": [{ "name": "bottle", "description": "A sialed plastic bottle of water.", "action": { "text": "You feel fresh" } },
    { "name": "picture", "description": "Looks like aIt resembles an old master's degree certificate awarded to a certain Andrea Venturi." }],
  },
  "2": {
    "description": "There is nothing here",
    "exit": { "W": "0" }
  },
  "3": {
    "description": "There is nothing here, but more dark.",
    "exit": { "E": "0" }
  }
}