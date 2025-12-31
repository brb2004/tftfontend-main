import Box from "@mui/material/Box";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid/models/colDef";

export interface Trait {
  id: number;
  label: string;
  tier: number;
  image: string;
}

const Traits: Trait[] = [
  // Bilgewater
  { id: 301, label: '3 bilgewater', tier: 1, image: './src/images/trait_icons/tft16_bilgewater_1.svg' },
  { id: 302, label: '5 bilgewater', tier: 2, image: './src/images/trait_icons/tft16_bilgewater_2.svg' },
  { id: 303, label: '7 bilgewater', tier: 3, image: './src/images/trait_icons/tft16_bilgewater_3.svg' },

  // Blacksmith
  { id: 304, label: 'blacksmith', tier: 1, image: './src/images/trait_icons/tft16_blacksmith_1.svg' },

  // Caretaker
  { id: 305, label: 'caretaker', tier: 1, image: './src/images/trait_icons/tft16_caretaker_1.svg' },

  // Chronokeeper
  { id: 306, label: 'chronokeeper', tier: 1, image: './src/images/trait_icons/tft16_chronokeeper_1.svg' },

  // Dark Child
  { id: 307, label: 'dark child', tier: 1, image: './src/images/trait_icons/tft16_darkchild_1.svg' },

  // Defender
  { id: 308, label: '2 defender', tier: 1, image: './src/images/trait_icons/tft16_defender_1.svg' },
  { id: 309, label: '4 defender', tier: 2, image: './src/images/trait_icons/tft16_defender_2.svg' },
  { id: 310, label: '6 defender', tier: 3, image: './src/images/trait_icons/tft16_defender_3.svg' },
  { id: 311, label: '8 defender', tier: 4, image: './src/images/trait_icons/tft16_defender_4.svg' },

  // Demacia
  { id: 312, label: '3 demacia', tier: 1, image: './src/images/trait_icons/tft16_demacia_1.svg' },
  { id: 313, label: '5 demacia', tier: 2, image: './src/images/trait_icons/tft16_demacia_2.svg' },
  { id: 314, label: '7 demacia', tier: 3, image: './src/images/trait_icons/tft16_demacia_3.svg' },
  { id: 315, label: '9 demacia', tier: 4, image: './src/images/trait_icons/tft16_demacia_4.svg' },

  // Emperor
  { id: 316, label: 'emperor', tier: 1, image: './src/images/trait_icons/tft16_emperor_1.svg' },

  // Freljord
  { id: 317, label: '3 freljord', tier: 1, image: './src/images/trait_icons/tft16_freljord_1.svg' },
  { id: 318, label: '5 freljord', tier: 2, image: './src/images/trait_icons/tft16_freljord_2.svg' },
  { id: 319, label: '7 freljord', tier: 3, image: './src/images/trait_icons/tft16_freljord_3.svg' },

  // Glutton
  { id: 320, label: 'glutton', tier: 1, image: './src/images/trait_icons/tft16_glutton_1.svg' },

  // Gunslinger
  { id: 321, label: '2 gunslinger', tier: 2, image: './src/images/trait_icons/tft16_gunslinger_2.svg' },
  { id: 322, label: '4 gunslinger', tier: 4, image: './src/images/trait_icons/tft16_gunslinger_4.svg' },

  // Heroic
  { id: 323, label: 'heroic', tier: 1, image: './src/images/trait_icons/tft16_heroic_1.svg' },

  // HexMech
  { id: 324, label: 'hexmech', tier: 1, image: './src/images/trait_icons/tft16_hexmech_1.svg' },

  // Invoker
  { id: 325, label: '2 invoker', tier: 2, image: './src/images/trait_icons/tft16_invoker_2.svg' },
  { id: 326, label: '4 invoker', tier: 4, image: './src/images/trait_icons/tft16_invoker_4.svg' },

  // Ionia
  { id: 327, label: '3 ionia', tier: 1, image: './src/images/trait_icons/tft16_ionia_1.svg' },
  { id: 328, label: '5 ionia', tier: 2, image: './src/images/trait_icons/tft16_ionia_2.svg' },
  { id: 329, label: '7 ionia', tier: 3, image: './src/images/trait_icons/tft16_ionia_3.svg' },
  { id: 330, label: '10 ionia', tier: 4, image: './src/images/trait_icons/tft16_ionia_4.svg' },

  // Juggernaut
  { id: 331, label: '2 juggernaut', tier: 2, image: './src/images/trait_icons/tft16_juggernaut_2.svg' },
  { id: 332, label: '4 juggernaut', tier: 4, image: './src/images/trait_icons/tft16_juggernaut_4.svg' },

  // Longshot
  { id: 333, label: '2 longshot', tier: 2, image: './src/images/trait_icons/tft16_longshot_2.svg' },
  { id: 334, label: '3 longshot', tier: 3, image: './src/images/trait_icons/tft16_longshot_3.svg' },
  { id: 335, label: '4 longshot', tier: 4, image: './src/images/trait_icons/tft16_longshot_4.svg' },

  // Magus (Disruptor)
  { id: 336, label: '2 disruptor', tier: 2, image: './src/images/trait_icons/tft16_magus_2.svg' },
  { id: 337, label: '4 disruptor', tier: 4, image: './src/images/trait_icons/tft16_magus_4.svg' },

  // Noxus
  { id: 338, label: '3 noxus', tier: 1, image: './src/images/trait_icons/tft16_noxus_1.svg' },
  { id: 339, label: '5 noxus', tier: 2, image: './src/images/trait_icons/tft16_noxus_2.svg' },
  { id: 340, label: '7 noxus', tier: 3, image: './src/images/trait_icons/tft16_noxus_3.svg' },
  { id: 341, label: '10 noxus', tier: 4, image: './src/images/trait_icons/tft16_noxus_4.svg' },

  // Piltover
  { id: 342, label: '2 piltover', tier: 1, image: './src/images/trait_icons/tft16_piltover_1.svg' },
  { id: 343, label: '4 piltover', tier: 2, image: './src/images/trait_icons/tft16_piltover_2.svg' },
  { id: 344, label: '6 piltover', tier: 3, image: './src/images/trait_icons/tft16_piltover_3.svg' },
  { id: 345, label: 'piltover', tier: 4, image: './src/images/trait_icons/tft16_piltover_4.svg' },

  // Runemage
  { id: 346, label: 'runemage', tier: 1, image: './src/images/trait_icons/tft16_runemage_1.svg' },

  // Shadow Isles
  { id: 347, label: '2 shadow isles', tier: 1, image: './src/images/trait_icons/tft16_shadowisles_1.svg' },
  { id: 348, label: '3 shadow isles', tier: 2, image: './src/images/trait_icons/tft16_shadowisles_2.svg' },
  { id: 349, label: '4 shadow isles', tier: 3, image: './src/images/trait_icons/tft16_shadowisles_3.svg' },
  { id: 350, label: '5 shadow isles', tier: 4, image: './src/images/trait_icons/tft16_shadowisles_4.svg' },

  // Shurima
  { id: 351, label: '1 shurima', tier: 1, image: './src/images/trait_icons/tft16_shurima_1.svg' },
  { id: 352, label: '2 shurima', tier: 2, image: './src/images/trait_icons/tft16_shurima_2.svg' },
  { id: 353, label: '3 shurima', tier: 3, image: './src/images/trait_icons/tft16_shurima_3.svg' },
  { id: 354, label: '4 shurima', tier: 4, image: './src/images/trait_icons/tft16_shurima_4.svg' },

  // Slayer
  { id: 355, label: '2 slayer', tier: 2, image: './src/images/trait_icons/tft16_slayer_2.svg' },
  { id: 356, label: '4 slayer', tier: 4, image: './src/images/trait_icons/tft16_slayer_4.svg' },

  // Sorcerer (Arcanist)
  { id: 357, label: '2 arcanist', tier: 1, image: './src/images/trait_icons/tft16_sorcerer_1.svg' },
  { id: 358, label: '4 arcanist', tier: 2, image: './src/images/trait_icons/tft16_sorcerer_2.svg' },
  { id: 359, label: '6 arcanist', tier: 3, image: './src/images/trait_icons/tft16_sorcerer_3.svg' },

  // Targon
  { id: 361, label: 'targon', tier: 1, image: './src/images/trait_icons/tft16_targon_1.svg' },

  // Vanquisher
  { id: 362, label: '2 vanquisher', tier: 1, image: './src/images/trait_icons/tft16_vanquisher_1.svg' },
  { id: 363, label: '3 vanquisher', tier: 2, image: './src/images/trait_icons/tft16_vanquisher_2.svg' },
  { id: 364, label: '4 vanquisher', tier: 3, image: './src/images/trait_icons/tft16_vanquisher_3.svg' },
  { id: 365, label: '5 vanquisher', tier: 4, image: './src/images/trait_icons/tft16_vanquisher_4.svg' },

  // Void
  { id: 366, label: '2 void', tier: 1, image: './src/images/trait_icons/tft16_void_1.svg' },
  { id: 367, label: '4 void', tier: 2, image: './src/images/trait_icons/tft16_void_2.svg' },
  { id: 368, label: '6 void', tier: 3, image: './src/images/trait_icons/tft16_void_3.svg' },
  { id: 369, label: '9 void', tier: 4, image: './src/images/trait_icons/tft16_void_4.svg' },

  // Warden
  { id: 370, label: '2 warden', tier: 1, image: './src/images/trait_icons/tft16_warden_1.svg' },
  { id: 371, label: '3 warden', tier: 2, image: './src/images/trait_icons/tft16_warden_2.svg' },
  { id: 372, label: '4 warden', tier: 3, image: './src/images/trait_icons/tft16_warden_3.svg' },
  { id: 373, label: '5 warden', tier: 4, image: './src/images/trait_icons/tft16_warden_4.svg' },

  // Yordle
  { id: 374, label: '2 yordle', tier: 1, image: './src/images/trait_icons/tft16_yordle_1.svg' },
  { id: 375, label: '4 yordle', tier: 2, image: './src/images/trait_icons/tft16_yordle_2.svg' },
  { id: 376, label: '6 yordle', tier: 3, image: './src/images/trait_icons/tft16_yordle_3.svg' },
  { id: 377, label: '10 yordle', tier: 4, image: './src/images/trait_icons/tft16_yordle_4.svg' },

  // Zaun
  { id: 378, label: '3 zaun', tier: 1, image: './src/images/trait_icons/tft16_zaun_1.svg' },
  { id: 379, label: '5 zaun', tier: 2, image: './src/images/trait_icons/tft16_zaun_2.svg' },
  { id: 380, label: '7 zaun', tier: 3, image: './src/images/trait_icons/tft16_zaun_3.svg' },
];

const columns: GridColDef<Trait>[] = [
  {
    field: "image",
    headerName: "",
    width: 90,
    sortable: false,
    filterable: false,
    renderCell: (params) => (
      <img
        src={params.value}
        alt=""
        style={{ width: 48, height: 48, borderRadius: 8 }}
      />
    ),
  },
  {
    field: "label",
    headerName: "Trait Name",
    flex: 1,
    minWidth: 240,
  },
];
const paginationModel = { page: 0, pageSize: 100 };
function TraitPlacement() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        width: '100vw',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        pt: 4,
        backgroundColor: '#3b19b8ff',
        px: 2, 
      }}
    >
      <Box
        sx={{
          width: '100vw',
          maxWidth: 1200,
          height: 1200,
          backgroundColor: 'white',
          borderRadius: 2,
          boxShadow: 3,
        }}
      >
        <DataGrid
          rows={Traits}
          columns={columns}
          getRowId ={(row) => row.id}
          initialState={{ pagination: { paginationModel } }}
          pageSizeOptions={[100]}
          sx={{ border: 0, width: "100%", height: "100%" }}
        />
      </Box>
    </Box>
  );
}
export { TraitPlacement };
export default Traits;