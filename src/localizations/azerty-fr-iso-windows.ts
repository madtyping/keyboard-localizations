import {isoPhysicalLayout} from '../physicalLayouts';
import type {KeyboardLayout} from '../types.js';

export const azertyFrIsoWindows: KeyboardLayout = {
  "label": "AZERTY (French) - ISO (windows)",
  "id": "azerty-fr-iso-windows",
  "languageCode": "azerty-fr",
  "language": "AZERTY (French)",
  "os": "windows",
  "logical": {
    "Backquote": {
      "chars": [
        {
          "char": "²",
          "modifiers": [
            []
          ]
        }
      ]
    },
    "Digit1": {
      "chars": [
        {
          "char": "&",
          "modifiers": [
            []
          ]
        },
        {
          "char": "1",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "Digit2": {
      "chars": [
        {
          "char": "é",
          "modifiers": [
            []
          ]
        },
        {
          "char": "2",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        },
        {
          "char": "~",
          "modifiers": [
            [
              "ControlLeft",
              "AltRight"
            ]
          ],
          "isDead": true
        }
      ]
    },
    "Digit3": {
      "chars": [
        {
          "char": "\"",
          "modifiers": [
            []
          ]
        },
        {
          "char": "3",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        },
        {
          "char": "#",
          "modifiers": [
            [
              "ControlLeft",
              "AltRight"
            ]
          ]
        }
      ]
    },
    "Digit4": {
      "chars": [
        {
          "char": "'",
          "modifiers": [
            []
          ]
        },
        {
          "char": "4",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        },
        {
          "char": "{",
          "modifiers": [
            [
              "ControlLeft",
              "AltRight"
            ]
          ]
        }
      ]
    },
    "Digit5": {
      "chars": [
        {
          "char": "(",
          "modifiers": [
            []
          ]
        },
        {
          "char": "5",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        },
        {
          "char": "[",
          "modifiers": [
            [
              "ControlLeft",
              "AltRight"
            ]
          ]
        }
      ]
    },
    "Digit6": {
      "chars": [
        {
          "char": "-",
          "modifiers": [
            []
          ]
        },
        {
          "char": "6",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        },
        {
          "char": "|",
          "modifiers": [
            [
              "ControlLeft",
              "AltRight"
            ]
          ]
        }
      ]
    },
    "Digit7": {
      "chars": [
        {
          "char": "è",
          "modifiers": [
            []
          ]
        },
        {
          "char": "7",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        },
        {
          "char": "`",
          "modifiers": [
            [
              "ControlLeft",
              "AltRight"
            ]
          ],
          "isDead": true
        }
      ]
    },
    "Digit8": {
      "chars": [
        {
          "char": "_",
          "modifiers": [
            []
          ]
        },
        {
          "char": "8",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        },
        {
          "char": "\\",
          "modifiers": [
            [
              "ControlLeft",
              "AltRight"
            ]
          ]
        }
      ]
    },
    "Digit9": {
      "chars": [
        {
          "char": "ç",
          "modifiers": [
            []
          ]
        },
        {
          "char": "9",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        },
        {
          "char": "^",
          "modifiers": [
            [
              "ControlLeft",
              "AltRight"
            ]
          ]
        }
      ]
    },
    "Digit0": {
      "chars": [
        {
          "char": "à",
          "modifiers": [
            []
          ]
        },
        {
          "char": "0",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        },
        {
          "char": "@",
          "modifiers": [
            [
              "ControlLeft",
              "AltRight"
            ]
          ]
        }
      ]
    },
    "Minus": {
      "chars": [
        {
          "char": ")",
          "modifiers": [
            []
          ]
        },
        {
          "char": "°",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        },
        {
          "char": "]",
          "modifiers": [
            [
              "ControlLeft",
              "AltRight"
            ]
          ]
        }
      ]
    },
    "Equal": {
      "chars": [
        {
          "char": "=",
          "modifiers": [
            []
          ]
        },
        {
          "char": "+",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        },
        {
          "char": "}",
          "modifiers": [
            [
              "ControlLeft",
              "AltRight"
            ]
          ]
        }
      ]
    },
    "KeyQ": {
      "chars": [
        {
          "char": "a",
          "modifiers": [
            []
          ]
        },
        {
          "char": "A",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "KeyW": {
      "chars": [
        {
          "char": "z",
          "modifiers": [
            []
          ]
        },
        {
          "char": "Z",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "KeyE": {
      "chars": [
        {
          "char": "e",
          "modifiers": [
            []
          ]
        },
        {
          "char": "E",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        },
        {
          "char": "ê",
          "modifiers": [
            []
          ],
          "sequence": "BracketLeft+KeyE"
        },
        {
          "char": "€",
          "modifiers": [
            [
              "ControlLeft",
              "AltRight"
            ]
          ]
        }
      ]
    },
    "KeyR": {
      "chars": [
        {
          "char": "r",
          "modifiers": [
            []
          ]
        },
        {
          "char": "R",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "KeyT": {
      "chars": [
        {
          "char": "t",
          "modifiers": [
            []
          ]
        },
        {
          "char": "T",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "KeyY": {
      "chars": [
        {
          "char": "y",
          "modifiers": [
            []
          ]
        },
        {
          "char": "Y",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "KeyU": {
      "chars": [
        {
          "char": "u",
          "modifiers": [
            []
          ]
        },
        {
          "char": "U",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "KeyI": {
      "chars": [
        {
          "char": "i",
          "modifiers": [
            []
          ]
        },
        {
          "char": "I",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "KeyO": {
      "chars": [
        {
          "char": "o",
          "modifiers": [
            []
          ]
        },
        {
          "char": "O",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "KeyP": {
      "chars": [
        {
          "char": "p",
          "modifiers": [
            []
          ]
        },
        {
          "char": "P",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "BracketRight": {
      "chars": [
        {
          "char": "$",
          "modifiers": [
            []
          ]
        },
        {
          "char": "£",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        },
        {
          "char": "¤",
          "modifiers": [
            [
              "ControlLeft",
              "AltRight"
            ]
          ]
        }
      ]
    },
    "KeyA": {
      "chars": [
        {
          "char": "q",
          "modifiers": [
            []
          ]
        },
        {
          "char": "Q",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "KeyS": {
      "chars": [
        {
          "char": "s",
          "modifiers": [
            []
          ]
        },
        {
          "char": "S",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "KeyD": {
      "chars": [
        {
          "char": "d",
          "modifiers": [
            []
          ]
        },
        {
          "char": "D",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "KeyF": {
      "chars": [
        {
          "char": "f",
          "modifiers": [
            []
          ]
        },
        {
          "char": "F",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "KeyG": {
      "chars": [
        {
          "char": "g",
          "modifiers": [
            []
          ]
        },
        {
          "char": "G",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "KeyH": {
      "chars": [
        {
          "char": "h",
          "modifiers": [
            []
          ]
        },
        {
          "char": "H",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "KeyJ": {
      "chars": [
        {
          "char": "j",
          "modifiers": [
            []
          ]
        },
        {
          "char": "J",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "KeyK": {
      "chars": [
        {
          "char": "k",
          "modifiers": [
            []
          ]
        },
        {
          "char": "K",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "KeyL": {
      "chars": [
        {
          "char": "l",
          "modifiers": [
            []
          ]
        },
        {
          "char": "L",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "Semicolon": {
      "chars": [
        {
          "char": "m",
          "modifiers": [
            []
          ]
        },
        {
          "char": "M",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "Quote": {
      "chars": [
        {
          "char": "ù",
          "modifiers": [
            []
          ]
        },
        {
          "char": "%",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "Backslash": {
      "chars": [
        {
          "char": "*",
          "modifiers": [
            []
          ]
        },
        {
          "char": "µ",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "IntlBackslash": {
      "chars": [
        {
          "char": "<",
          "modifiers": [
            []
          ]
        },
        {
          "char": ">",
          "modifiers": [
            [
              "ShiftLeft"
            ]
          ]
        }
      ]
    },
    "KeyZ": {
      "chars": [
        {
          "char": "w",
          "modifiers": [
            []
          ]
        },
        {
          "char": "W",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "KeyX": {
      "chars": [
        {
          "char": "x",
          "modifiers": [
            []
          ]
        },
        {
          "char": "X",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "KeyC": {
      "chars": [
        {
          "char": "c",
          "modifiers": [
            []
          ]
        },
        {
          "char": "C",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "KeyV": {
      "chars": [
        {
          "char": "v",
          "modifiers": [
            []
          ]
        },
        {
          "char": "V",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "KeyB": {
      "chars": [
        {
          "char": "b",
          "modifiers": [
            []
          ]
        },
        {
          "char": "B",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "KeyN": {
      "chars": [
        {
          "char": "n",
          "modifiers": [
            []
          ]
        },
        {
          "char": "N",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "KeyM": {
      "chars": [
        {
          "char": ",",
          "modifiers": [
            []
          ]
        },
        {
          "char": "?",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "Comma": {
      "chars": [
        {
          "char": ";",
          "modifiers": [
            []
          ]
        },
        {
          "char": ".",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "Period": {
      "chars": [
        {
          "char": ":",
          "modifiers": [
            []
          ]
        },
        {
          "char": "/",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "Slash": {
      "chars": [
        {
          "char": "!",
          "modifiers": [
            []
          ]
        },
        {
          "char": "§",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "CapsLock"
            ]
          ]
        }
      ]
    },
    "BracketLeft": {
      "chars": [
        {
          "char": "̂",
          "modifiers": [
            []
          ],
          "isDead": true
        },
        {
          "char": "̈",
          "modifiers": [
            [
              "ShiftLeft"
            ],
            [
              "ShiftRight"
            ]
          ],
          "isDead": true
        }
      ]
    }
  },
  "physical": isoPhysicalLayout
}
