import Box from "@mui/material/Box";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";

interface Champion {
  id: number;
  label: string;
  image: string;
}

const champions: Champion[] = [
  { id: 1, label: 'Aatrox', image: './src/images/unit_icons/TFT16_Aatrox.jpg' },
  { id: 2, label: 'Ahri', image: './src/images/unit_icons/TFT16_Ahri.jpg' },
  { id: 3, label: 'Ambessa', image: './src/images/unit_icons/TFT16_Ambessa.jpg' },
  { id: 4, label: 'Anivia', image: './src/images/unit_icons/TFT16_Anivia.jpg' },
  { id: 5, label: 'Annie', image: './src/images/unit_icons/TFT16_Annie.jpg' },
  { id: 6, label: 'Aphelios', image: './src/images/unit_icons/TFT16_Aphelios.jpg' },
  { id: 7, label: 'Ashe', image: './src/images/unit_icons/TFT16_Ashe.jpg' },
  { id: 8, label: 'Aurelion Sol', image: './src/images/unit_icons/TFT16_AurelionSol.jpg' },
  { id: 9, label: 'Azir', image: './src/images/unit_icons/TFT16_Azir.jpg' },
  { id: 10, label: 'Bard', image: './src/images/unit_icons/TFT16_Bard.jpg' },
  { id: 11, label: 'Baron Nashor', image: './src/images/unit_icons/TFT16_BaronNashor.jpg' },
  { id: 12, label: 'Belveth', image: './src/images/unit_icons/TFT16_Belveth.jpg' },
  { id: 13, label: 'Blitzcrank', image: './src/images/unit_icons/TFT16_Blitzcrank.jpg' },
  { id: 14, label: 'Braum', image: './src/images/unit_icons/TFT16_Braum.jpg' },
  { id: 15, label: 'Briar', image: './src/images/unit_icons/TFT16_Briar.jpg' },
  { id: 16, label: 'Brock', image: './src/images/unit_icons/TFT16_Brock.jpg' },
  { id: 17, label: 'Caitlyn', image: './src/images/unit_icons/TFT16_Caitlyn.jpg' },
  { id: 18, label: 'Chogath', image: './src/images/unit_icons/TFT16_Chogath.jpg' },
  { id: 19, label: 'Darius', image: './src/images/unit_icons/TFT16_Darius.jpg' },
  { id: 20, label: 'Diana', image: './src/images/unit_icons/TFT16_Diana.jpg' },
  { id: 21, label: 'Dr Mundo', image: './src/images/unit_icons/TFT16_DrMundo.jpg' },
  { id: 22, label: 'Draven', image: './src/images/unit_icons/TFT16_Draven.jpg' },
  { id: 23, label: 'Ekko', image: './src/images/unit_icons/TFT16_Ekko.jpg' },
  { id: 24, label: 'Fiddlesticks', image: './src/images/unit_icons/TFT16_Fiddlesticks.jpg' },
  { id: 25, label: 'Fizz', image: './src/images/unit_icons/TFT16_Fizz.jpg' },
  { id: 26, label: 'Galio', image: './src/images/unit_icons/TFT16_Galio.jpg' },
  { id: 27, label: 'Gangplank', image: './src/images/unit_icons/TFT16_Gangplank.jpg' },
  { id: 28, label: 'Garen', image: './src/images/unit_icons/TFT16_Garen.jpg' },
  { id: 29, label: 'Graves', image: './src/images/unit_icons/TFT16_Graves.jpg' },
  { id: 30, label: 'Gwen', image: './src/images/unit_icons/TFT16_Gwen.jpg' },
  { id: 31, label: 'Illaoi', image: './src/images/unit_icons/TFT16_Illaoi.jpg' },
  { id: 32, label: 'Jarvan IV', image: './src/images/unit_icons/TFT16_JarvanIV.jpg' },
  { id: 33, label: 'Jhin', image: './src/images/unit_icons/TFT16_Jhin.jpg' },
  { id: 34, label: 'Jinx', image: './src/images/unit_icons/TFT16_Jinx.jpg' },
  { id: 35, label: 'Kaisa', image: './src/images/unit_icons/TFT16_Kaisa.jpg' },
  { id: 36, label: 'Kalista', image: './src/images/unit_icons/TFT16_Kalista.jpg' },
  { id: 37, label: 'Kennen', image: './src/images/unit_icons/TFT16_Kennen.jpg' },
  { id: 38, label: 'Kindred', image: './src/images/unit_icons/TFT16_Kindred.jpg' },
  { id: 39, label: 'Kobuko & Yuumi', image: './src/images/unit_icons/tft16_kobuko.jpg' },
  { id: 40, label: 'Kogmaw', image: './src/images/unit_icons/TFT16_Kogmaw.jpg' },
  { id: 41, label: 'Leblanc', image: './src/images/unit_icons/TFT16_Leblanc.jpg' },
  { id: 42, label: 'Leona', image: './src/images/unit_icons/TFT16_Leona.jpg' },
  { id: 43, label: 'Lissandra', image: './src/images/unit_icons/TFT16_Lissandra.jpg' },
  { id: 44, label: 'Loris', image: './src/images/unit_icons/TFT16_Loris.jpg' },
  { id: 45, label: 'Lucian & Senna', image: './src/images/unit_icons/tft16_lucian.jpg' },
  { id: 46, label: 'Lulu', image: './src/images/unit_icons/TFT16_Lulu.jpg' },
  { id: 47, label: 'Lux', image: './src/images/unit_icons/TFT16_Lux.jpg' },
  { id: 48, label: 'Malzahar', image: './src/images/unit_icons/TFT16_Malzahar.jpg' },
  { id: 49, label: 'Mel', image: './src/images/unit_icons/TFT16_Mel.jpg' },
  { id: 50, label: 'Milio', image: './src/images/unit_icons/TFT16_Milio.jpg' },
  { id: 51, label: 'Miss Fortune', image: './src/images/unit_icons/TFT16_MissFortune.jpg' },
  { id: 52, label: 'Nasus', image: './src/images/unit_icons/TFT16_Nasus.jpg' },
  { id: 53, label: 'Nautilus', image: './src/images/unit_icons/TFT16_Nautilus.jpg' },
  { id: 54, label: 'Neeko', image: './src/images/unit_icons/TFT16_Neeko.jpg' },
  { id: 55, label: 'Nidalee', image: './src/images/unit_icons/TFT16_Nidalee.jpg' },
  { id: 56, label: 'Orianna', image: './src/images/unit_icons/TFT16_Orianna.jpg' },
  { id: 57, label: 'Ornn', image: './src/images/unit_icons/TFT16_Ornn.jpg' },
  { id: 58, label: 'Poppy', image: './src/images/unit_icons/TFT16_Poppy.jpg' },
  { id: 59, label: 'Qiyana', image: './src/images/unit_icons/TFT16_Qiyana.jpg' },
  { id: 60, label: 'RekSai', image: './src/images/unit_icons/TFT16_RekSai.jpg' },
  { id: 61, label: 'Renekton', image: './src/images/unit_icons/TFT16_Renekton.jpg' },
  { id: 62, label: 'Rift Herald', image: './src/images/unit_icons/TFT16_RiftHerald.jpg' },
  { id: 63, label: 'Rumble', image: './src/images/unit_icons/TFT16_Rumble.jpg' },
  { id: 64, label: 'Ryze', image: './src/images/unit_icons/TFT16_Ryze.jpg' },
  { id: 65, label: 'Sejuani', image: './src/images/unit_icons/TFT16_Sejuani.jpg' },
  { id: 66, label: 'Seraphine', image: './src/images/unit_icons/TFT16_Seraphine.jpg' },
  { id: 67, label: 'Sett', image: './src/images/unit_icons/TFT16_Sett.jpg' },
  { id: 68, label: 'Shen', image: './src/images/unit_icons/TFT16_Shen.jpg' },
  { id: 69, label: 'Shyvana', image: './src/images/unit_icons/TFT16_Shyvana.jpg' },
  { id: 70, label: 'Singed', image: './src/images/unit_icons/TFT16_Singed.jpg' },
  { id: 71, label: 'Sion', image: './src/images/unit_icons/TFT16_Sion.jpg' },
  { id: 72, label: 'Skarner', image: './src/images/unit_icons/TFT16_Skarner.jpg' },
  { id: 73, label: 'Sona', image: './src/images/unit_icons/TFT16_Sona.jpg' },
  { id: 74, label: 'Swain', image: './src/images/unit_icons/TFT16_Swain.jpg' },
  { id: 75, label: 'Sylas', image: './src/images/unit_icons/TFT16_Sylas.jpg' },
  { id: 76, label: 'T-Hex', image: './src/images/unit_icons/tft16_thex.jpg' },
  { id: 77, label: 'Tahm Kench', image: './src/images/unit_icons/TFT16_TahmKench.jpg' },
  { id: 78, label: 'Taric', image: './src/images/unit_icons/TFT16_Taric.jpg' },
  { id: 79, label: 'Teemo', image: './src/images/unit_icons/TFT16_Teemo.jpg' },
  { id: 80, label: 'Thresh', image: './src/images/unit_icons/TFT16_Thresh.jpg' },
  { id: 81, label: 'Tibbers', image: './src/images/unit_icons/tft16_annietibbers.jpg' },
  { id: 82, label: 'Tristana', image: './src/images/unit_icons/TFT16_Tristana.jpg' },
  { id: 83, label: 'Tryndamere', image: './src/images/unit_icons/TFT16_Tryndamere.jpg' },
  { id: 84, label: 'Twisted Fate', image: './src/images/unit_icons/TFT16_TwistedFate.jpg' },
  { id: 85, label: 'Vayne', image: './src/images/unit_icons/TFT16_Vayne.jpg' },
  { id: 86, label: 'Veigar', image: './src/images/unit_icons/TFT16_Veigar.jpg' },
  { id: 87, label: 'Vi', image: './src/images/unit_icons/TFT16_Vi.jpg' },
  { id: 88, label: 'Viego', image: './src/images/unit_icons/TFT16_Viego.jpg' },
  { id: 89, label: 'Volibear', image: './src/images/unit_icons/TFT16_Volibear.jpg' },
  { id: 90, label: 'Warwick', image: './src/images/unit_icons/TFT16_Warwick.jpg' },
  { id: 91, label: 'Wukong', image: './src/images/unit_icons/TFT16_Wukong.jpg' },
  { id: 92, label: 'Xerath', image: './src/images/unit_icons/TFT16_Xerath.jpg' },
  { id: 93, label: 'Xin Zhao', image: './src/images/unit_icons/TFT16_XinZhao.jpg' },
  { id: 94, label: 'Yasuo', image: './src/images/unit_icons/TFT16_Yasuo.jpg' },
  { id: 95, label: 'Yone', image: './src/images/unit_icons/TFT16_Yone.jpg' },
  { id: 96, label: 'Yorick', image: './src/images/unit_icons/TFT16_Yorick.jpg' },
  { id: 97, label: 'Yunara', image: './src/images/unit_icons/TFT16_Yunara.jpg' },
  { id: 98, label: 'Zaahen', image: './src/images/unit_icons/TFT16_Zaahen.jpg' },
  { id: 99, label: 'Ziggs', image: './src/images/unit_icons/TFT16_Ziggs.jpg' },
  { id: 100, label: 'Zilean', image: './src/images/unit_icons/TFT16_Zilean.jpg' },
  { id: 101, label: 'Zoe', image: './src/images/unit_icons/TFT16_Zoe.jpg' },
];
const columns: GridColDef<Champion>[] = [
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
    headerName: "Unit Name",
    flex: 1,
    minWidth: 240,
  },
];
function ChampionPlacement() {
  return (
    <Box
      sx={{
        minHeight: '50vh',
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
          backgroundColor: 'white',
          borderRadius: 2,
          boxShadow: 3,
        }}
      >
        <DataGrid
          autoHeight
          rows={champions}
          columns={columns}
          getRowId={(row) => row.id}
        />
      </Box>
    </Box>
  );
}
export { ChampionPlacement };
export default champions;