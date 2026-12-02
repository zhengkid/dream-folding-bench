window.FIG = {
 "colours": {
  "Claude Code": "#B5613C",
  "Gemini CLI": "#3A78B2",
  "Codex CLI": "#6A9A3A",
  "Antigravity": "#1B3A70",
  "server": "#9AA0A6"
 },
 "casp16": {
  "units": 75,
  "hours": 3,
  "setting": "open-book",
  "af3": 85.4113698630137,
  "rows": [
   {
    "key": "fable52",
    "model": "fable52",
    "label": "Claude Fable 5.2",
    "harness": "Claude Code",
    "mean": 56.904577777777774,
    "sd": 0.16627978207204222,
    "per_run": [
     57.094,
     56.783,
     56.836
    ],
    "runs": 3,
    "new": false,
    "foot": ""
   },
   {
    "key": "neon_antigravity",
    "model": "neon",
    "label": "Gemini 4 Neon + Antigravity",
    "harness": "Antigravity",
    "mean": 56.510355555555556,
    "sd": 0.24991989235071646,
    "per_run": [
     56.67080000000001,
     56.2224,
     56.63786666666667
    ],
    "runs": 3,
    "new": true,
    "foot": ""
   },
   {
    "key": "neon",
    "model": "neon",
    "label": "Gemini 4 Neon + Gemini CLI",
    "harness": "Gemini CLI",
    "mean": 55.33817777777778,
    "sd": 0.33279359858515717,
    "per_run": [
     55.226,
     55.713,
     55.076
    ],
    "runs": 3,
    "new": false,
    "foot": ""
   },
   {
    "key": "codex",
    "model": "codex",
    "label": "GPT-6.2 Sol",
    "harness": "Codex CLI",
    "mean": 53.336533333333335,
    "sd": 1.2766532705998639,
    "per_run": [
     53.323,
     54.62,
     52.067
    ],
    "runs": 3,
    "new": false,
    "foot": ""
   },
   {
    "key": "sonnet55",
    "model": "sonnet55",
    "label": "Claude Sonnet 5.5",
    "harness": "Claude Code",
    "mean": 52.711644444444445,
    "sd": 1.7136095358865988,
    "per_run": [
     50.739,
     53.83,
     53.566
    ],
    "runs": 3,
    "new": false,
    "foot": ""
   },
   {
    "key": "opus55",
    "model": "opus55",
    "label": "Claude Opus 5.5",
    "harness": "Claude Code",
    "mean": 52.48848888888889,
    "sd": 0.8965608297720129,
    "per_run": [
     51.722,
     53.474,
     52.269
    ],
    "runs": 3,
    "new": false,
    "foot": ""
   },
   {
    "key": "opus5",
    "model": "opus5",
    "label": "Claude Opus 5",
    "harness": "Claude Code",
    "mean": 51.757555555555555,
    "sd": 0.33593823065381073,
    "per_run": [
     51.629,
     52.139,
     51.505
    ],
    "runs": 3,
    "new": false,
    "foot": ""
   },
   {
    "key": "fable51",
    "model": "fable51",
    "label": "Claude Fable 5.1",
    "harness": "Claude Code",
    "mean": 49.6904,
    "sd": 1.7739592930316423,
    "per_run": [
     51.024,
     47.677,
     50.37
    ],
    "runs": 3,
    "new": false,
    "foot": ""
   },
   {
    "key": "argon",
    "model": "argon",
    "label": "Gemini 4 Argon",
    "harness": "Gemini CLI",
    "mean": 46.906977777777776,
    "sd": 3.065529088524947,
    "per_run": [
     50.417,
     45.552,
     44.753
    ],
    "runs": 3,
    "new": false,
    "foot": ""
   },
   {
    "key": "carbon",
    "model": "carbon",
    "label": "Gemini 4 Carbon",
    "harness": "Gemini CLI",
    "mean": 46.59742222222222,
    "sd": 1.0635461465897618,
    "per_run": [
     46.163,
     45.819,
     47.809
    ],
    "runs": 3,
    "new": false,
    "foot": ""
   },
   {
    "key": "flash38",
    "model": "flash38",
    "label": "Gemini 3.8 Flash",
    "harness": "Gemini CLI",
    "mean": 39.95084444444444,
    "sd": 1.6706563518347872,
    "per_run": [
     38.033,
     40.731,
     41.089
    ],
    "runs": 3,
    "new": false,
    "foot": ""
   },
   {
    "key": "hydrogen",
    "model": "hydrogen",
    "label": "Gemini 4 Hydrogen",
    "harness": "Gemini CLI",
    "mean": 36.04057777777778,
    "sd": 2.3142088692186746,
    "per_run": [
     36.81,
     33.44,
     37.872
    ],
    "runs": 3,
    "new": false,
    "foot": "†"
   },
   {
    "key": "gemini31pro",
    "model": "gemini31pro",
    "label": "Gemini 3.1 Pro",
    "harness": "Gemini CLI",
    "mean": 32.08177777777778,
    "sd": 4.5045857529772855,
    "per_run": [
     36.861,
     31.47,
     27.914
    ],
    "runs": 3,
    "new": false,
    "foot": ""
   }
  ],
  "jumps": [
   {
    "from": "neon",
    "to": "neon_antigravity",
    "diff": 1.172177777777776
   }
  ]
 },
 "casp12": {
  "units": 56,
  "setting": "open-book",
  "servers": 23,
  "rows": [
   {
    "key": "fable52_10h",
    "model": "fable52",
    "kind": "agent",
    "harness": "Claude Code",
    "hours": 10,
    "label": "Claude Fable 5.2, 10 h",
    "value": 57.38142857142857,
    "by_class": {
     "TBM": 73.15071428571429,
     "FM/TBM": 56.49375,
     "FM": 35.6595
    },
    "new": false
   },
   {
    "key": "fable52_3h",
    "model": "fable52",
    "kind": "agent",
    "harness": "Claude Code",
    "hours": 3,
    "label": "Claude Fable 5.2, 3 h",
    "value": 55.932678571428575,
    "by_class": {
     "TBM": 71.91428571428571,
     "FM/TBM": 55.22125,
     "FM": 33.842999999999996
    },
    "new": false
   },
   {
    "key": "neon_antigravity_3h",
    "model": "neon",
    "kind": "agent",
    "harness": "Antigravity",
    "hours": 3,
    "label": "Gemini 4 Neon + Antigravity, 3 h",
    "value": 55.153214285714284,
    "by_class": {
     "TBM": 71.56535714285714,
     "FM/TBM": 52.70125,
     "FM": 33.157
    },
    "new": true
   },
   {
    "key": "Zhang-Server",
    "model": null,
    "kind": "server",
    "harness": null,
    "hours": null,
    "label": "Zhang-Server",
    "value": 54.894821428571426,
    "by_class": {
     "TBM": 71.7525,
     "FM/TBM": 53.93125,
     "FM": 31.6795
    },
    "new": false
   },
   {
    "key": "neon_10h",
    "model": "neon",
    "kind": "agent",
    "harness": "Gemini CLI",
    "hours": 10,
    "label": "Gemini 4 Neon + Gemini CLI, 10 h",
    "value": 53.917142857142856,
    "by_class": {
     "TBM": 70.68285714285715,
     "FM/TBM": 51.17,
     "FM": 31.544
    },
    "new": false
   },
   {
    "key": "neon_3h",
    "model": "neon",
    "kind": "agent",
    "harness": "Gemini CLI",
    "hours": 3,
    "label": "Gemini 4 Neon + Gemini CLI, 3 h",
    "value": 53.650357142857146,
    "by_class": {
     "TBM": 71.27714285714286,
     "FM/TBM": 52.8725,
     "FM": 29.284
    },
    "new": false
   },
   {
    "key": "QUARK",
    "model": null,
    "kind": "server",
    "harness": null,
    "hours": null,
    "label": "QUARK",
    "value": 53.12517857142857,
    "by_class": {
     "TBM": 71.05571428571429,
     "FM/TBM": 49.15875,
     "FM": 29.608999999999998
    },
    "new": false
   },
   {
    "key": "BAKER-ROSETTASERVER",
    "model": null,
    "kind": "server",
    "harness": null,
    "hours": null,
    "label": "BAKER-ROSETTASERVER",
    "value": 52.69678571428572,
    "by_class": {
     "TBM": 71.0125,
     "FM/TBM": 45.7275,
     "FM": 29.8425
    },
    "new": false
   },
   {
    "key": "ToyPred_email",
    "model": null,
    "kind": "server",
    "harness": null,
    "hours": null,
    "label": "ToyPred_email",
    "value": 50.88607142857143,
    "by_class": {
     "TBM": 69.70035714285714,
     "FM/TBM": 49.2275,
     "FM": 25.2095
    },
    "new": false
   },
   {
    "key": "RaptorX",
    "model": null,
    "kind": "server",
    "harness": null,
    "hours": null,
    "label": "RaptorX",
    "value": 50.81107142857143,
    "by_class": {
     "TBM": 69.62107142857143,
     "FM/TBM": 49.2275,
     "FM": 25.1105
    },
    "new": false
   },
   {
    "key": "MULTICOM-CLUSTER",
    "model": null,
    "kind": "server",
    "harness": null,
    "hours": null,
    "label": "MULTICOM-CLUSTER",
    "value": 48.4125,
    "by_class": {
     "TBM": 67.1217857142857,
     "FM/TBM": 50.0075,
     "FM": 21.5815
    },
    "new": false
   }
  ],
  "jumps": [
   {
    "from": "neon_3h",
    "to": "neon_antigravity_3h",
    "hours": 3,
    "diff": 1.5028571428571382
   }
  ]
 },
 "jump": {
  "axis": [
   53,
   57
  ],
  "rows": [
   {
    "group": "CASP16",
    "label": "CASP16 · 3 h",
    "note": "75 units, mean of 3 runs",
    "from": {
     "value": 55.33817777777778,
     "per_run": [
      55.226,
      55.713,
      55.076
     ],
     "harness": "Gemini CLI"
    },
    "to": {
     "value": 56.510355555555556,
     "per_run": [
      56.67080000000001,
      56.2224,
      56.63786666666667
     ],
     "harness": "Antigravity"
    },
    "diff": 1.172177777777776,
    "refs": [
     {
      "kind": "agent",
      "name": "Claude Fable 5.2 + Claude Code",
      "value": 56.904577777777774
     }
    ]
   },
   {
    "group": "CASP12",
    "label": "CASP12 · 3 h",
    "note": "56 units",
    "from": {
     "value": 53.650357142857146,
     "per_run": null,
     "harness": "Gemini CLI"
    },
    "to": {
     "value": 55.153214285714284,
     "per_run": null,
     "harness": "Antigravity"
    },
    "diff": 1.5028571428571382,
    "refs": [
     {
      "kind": "agent",
      "name": "Claude Fable 5.2 + Claude Code",
      "value": 55.932678571428575
     },
     {
      "kind": "level",
      "name": "Zhang-Server",
      "value": 54.894821428571426
     }
    ]
   }
  ]
 },
 "casp17": {
  "units": 15,
  "targets": 14,
  "rows": [
   {
    "label": "Claude Fable 5.2, 10 h",
    "value": 42.55,
    "shown": "42.6",
    "colour": "#B5613C",
    "agent": true
   },
   {
    "label": "Gemini 4 Neon + Claude Code†, 3 h",
    "value": 41.844,
    "shown": "41.8",
    "colour": "#86B0D8",
    "agent": true
   },
   {
    "label": "Claude Fable 5.2, 3 h",
    "value": 41.55733333333333,
    "shown": "41.6",
    "colour": "#B5613C",
    "agent": true
   },
   {
    "label": "Gemini 4 Neon + Gemini CLI, 10 h",
    "value": 39.97533333333333,
    "shown": "40.0",
    "colour": "#3A78B2",
    "agent": true
   },
   {
    "label": "Gemini 4 Neon + Gemini CLI, 3 h",
    "value": 39.275333333333336,
    "shown": "39.3",
    "colour": "#3A78B2",
    "agent": true
   },
   {
    "label": "I-TASSER",
    "value": 28.14666666666667,
    "shown": "28.1",
    "colour": "#9AA0A6",
    "agent": false
   }
  ],
  "blue2": "#86B0D8",
  "refs": [
   {
    "name": "median group",
    "value": 73.16466666666666,
    "shown": "73.2"
   },
   {
    "name": "best group",
    "value": 77.51866666666666,
    "shown": "77.5"
   }
  ],
  "groups": 57
 }
};
