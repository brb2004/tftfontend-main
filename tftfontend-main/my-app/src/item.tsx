import{ DataGrid, type GridColDef } from '@mui/x-data-grid';
import Box from "@mui/material/Paper";


export interface Item {
  id: number;
  label: string;
  image: string;
}

const Items: Item[] = [
  { id: 201, label: 'Adaptive Helm', image: './src/images/item_icons/TFT15_AdaptiveHelm.jpg' },
  { id: 202, label: 'Archangel\'s Staff', image: './src/images/item_icons/TFT15_ArchangelsStaff.jpg' },
  { id: 203, label: 'Bloodthirster', image: './src/images/item_icons/TFT15_BloodThirster.jpg' },
  { id: 204, label: 'Blue Buff', image: './src/images/item_icons/TFT15_BlueBuff.jpg' },
  { id: 205, label: 'Bramble Vest', image: './src/images/item_icons/TFT15_BrambleVest.jpg' },
  { id: 206, label: 'Crownguard', image: './src/images/item_icons/TFT15_Crownguard.jpg' },
  { id: 207, label: 'Deathblade', image: './src/images/item_icons/TFT15_Deathblade.jpg' },
  { id: 208, label: 'Dragon\'s Claw', image: './src/images/item_icons/TFT15_DragonsClaw.jpg' },
  { id: 209, label: 'Edge of Night', image: './src/images/item_icons/TFT15_GuardianAngel.jpg' },
  { id: 210, label: 'Evenshroud', image: './src/images/item_icons/TFT15_SpectralGauntlet.jpg' },
  { id: 211, label: 'Gargoyle Stoneplate', image: './src/images/item_icons/TFT15_GargoyleStoneplate.jpg' },
  { id: 212, label: 'Giant Slayer', image: './src/images/item_icons/TFT15_MadredsBloodrazor.jpg' },
  { id: 213, label: 'Guinsoo\'s Rageblade', image: './src/images/item_icons/TFT15_GuinsoosRageblade.jpg' },
  { id: 214, label: 'Hand Of Justice', image: './src/images/item_icons/TFT15_UnstableConcoction.jpg' },
  { id: 215, label: 'Hextech Gunblade', image: './src/images/item_icons/TFT15_HextechGunblade.jpg' },
  { id: 216, label: 'Infinity Edge', image: './src/images/item_icons/TFT15_InfinityEdge.jpg' },
  { id: 217, label: 'Ionic Spark', image: './src/images/item_icons/TFT15_IonicSpark.jpg' },
  { id: 218, label: 'Jeweled Gauntlet', image: './src/images/item_icons/TFT15_JeweledGauntlet.jpg' },
  { id: 219, label: 'Kraken\'s Fury', image: './src/images/item_icons/TFT15_RunaansHurricane.jpg' },
  { id: 220, label: 'Last Whisper', image: './src/images/item_icons/TFT15_LastWhisper.jpg' },
  { id: 221, label: 'Morellonomicon', image: './src/images/item_icons/TFT15_Morellonomicon.jpg' },
  { id: 222, label: 'Nashor\'s Tooth', image: './src/images/item_icons/TFT15_Leviathan.jpg' },
  { id: 223, label: 'Protector\'s Vow', image: './src/images/item_icons/TFT15_FrozenHeart.jpg' },
  { id: 224, label: 'Quicksilver', image: './src/images/item_icons/TFT15_Quicksilver.jpg' },
  { id: 225, label: 'Rabadon\'s Deathcap', image: './src/images/item_icons/TFT15_RabadonsDeathcap.jpg' },
  { id: 226, label: 'Red Buff', image: './src/images/item_icons/TFT15_RedBuff.jpg' },
  { id: 227, label: 'Spear of Shojin', image: './src/images/item_icons/TFT15_SpearofShojin.jpg' },
  { id: 228, label: 'Spirit Visage', image: './src/images/item_icons/TFT15_Redemption.jpg' },
  { id: 229, label: 'Steadfast Heart', image: './src/images/item_icons/TFT15_NightHarvester.jpg' },
  { id: 230, label: 'Sterak\'s Gage', image: './src/images/item_icons/TFT15_SteraksGage.jpg' },
  { id: 231, label: 'Striker\'s Flail', image: './src/images/item_icons/TFT15_PowerGauntlet.jpg' },
  { id: 232, label: 'Sunfire Cape', image: './src/images/item_icons/TFT15_RedBuff.jpg' },
  { id: 233, label: 'Thief\'s Gloves', image: './src/images/item_icons/TFT15_ThiefsGloves.jpg' },
  { id: 234, label: 'Titan\'s Resolve', image: './src/images/item_icons/TFT15_TitansResolve.jpg' },
  { id: 235, label: 'Void Staff', image: './src/images/item_icons/TFT15_StatikkShiv.jpg' },
  { id: 236, label: 'Warmog\'s Armor', image: './src/images/item_icons/TFT15_WarmogsArmor.jpg' },
];

const columns: GridColDef<Item>[] = [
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
    headerName: "Item Name",
    flex: 1,
    minWidth: 240,
  },
];
const paginationModel = { page: 0, pageSize: 100 };
function ItemPlacement() {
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
          rows={Items}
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

export { ItemPlacement };
export default Items;