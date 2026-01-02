import Box from "@mui/material/Box";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";

interface Champion {
  id: number;
  label: string;
  image: string;
  logicalname: string;
}

const champions: Champion[] = [
  { id: 1, label: 'Aatrox', image: './src/images/unit_icons/TFT16_Aatrox.jpg', logicalname: "TFT16_Aatrox" },
  { id: 2, label: 'Ahri', image: './src/images/unit_icons/TFT16_Ahri.jpg', logicalname: "TFT16_Ahri" },
  { id: 3, label: 'Ambessa', image: './src/images/unit_icons/TFT16_Ambessa.jpg', logicalname: "TFT16_Ambessa" },
  { id: 4, label: 'Anivia', image: './src/images/unit_icons/TFT16_Anivia.jpg', logicalname: "TFT16_Anivia" },
  { id: 5, label: 'Annie', image: './src/images/unit_icons/TFT16_Annie.jpg', logicalname: "TFT16_Annie" },
  { id: 6, label: 'Aphelios', image: './src/images/unit_icons/TFT16_Aphelios.jpg', logicalname: "TFT16_Aphelios" },
  { id: 7, label: 'Ashe', image: './src/images/unit_icons/TFT16_Ashe.jpg', logicalname: "TFT16_Ashe" },
  { id: 8, label: 'Aurelion Sol', image: './src/images/unit_icons/TFT16_AurelionSol.jpg', logicalname: "TFT16_AurelionSol" },
  { id: 9, label: 'Azir', image: './src/images/unit_icons/TFT16_Azir.jpg', logicalname: "TFT16_Azir" },
  { id: 10, label: 'Bard', logicalname: "TFT16_Bard", image: './src/images/unit_icons/TFT16_Bard.jpg' },
  { id: 11, label: 'Baron Nashor', image: './src/images/unit_icons/TFT16_BaronNashor.jpg', logicalname: "TFT16_BaronNashor" },
  { id: 12, label: 'Belveth', image: './src/images/unit_icons/TFT16_Belveth.jpg', logicalname: "TFT16_Belveth" },
  { id: 13, label: 'Blitzcrank', image: './src/images/unit_icons/TFT16_Blitzcrank.jpg', logicalname: "TFT16_Blitzcrank" },
  { id: 14, label: 'Braum', image: './src/images/unit_icons/TFT16_Braum.jpg', logicalname: "TFT16_Braum" },
  { id: 15, label: 'Briar', image: './src/images/unit_icons/TFT16_Briar.jpg', logicalname: "TFT16_Briar" },
  { id: 16, label: 'Brock', image: './src/images/unit_icons/TFT16_Brock.jpg', logicalname: "TFT16_Brock" },
  { id: 17, label: 'Caitlyn', image: './src/images/unit_icons/TFT16_Caitlyn.jpg', logicalname: "TFT16_Caitlyn" },
  { id: 18, label: 'Chogath', image: './src/images/unit_icons/TFT16_Chogath.jpg', logicalname: "TFT16_Chogath" },
  { id: 19, label: 'Darius', image: './src/images/unit_icons/TFT16_Darius.jpg', logicalname: "TFT16_Darius" },
  { id: 20, label: 'Diana', image: './src/images/unit_icons/TFT16_Diana.jpg', logicalname: "TFT16_Diana" },
  { id: 21, label: 'Dr Mundo', image: './src/images/unit_icons/TFT16_DrMundo.jpg', logicalname: "TFT16_DrMundo" },
  { id: 22, label: 'Draven', image: './src/images/unit_icons/TFT16_Draven.jpg', logicalname: "TFT16_Draven" },
  { id: 23, label: 'Ekko', image: './src/images/unit_icons/TFT16_Ekko.jpg', logicalname: "TFT16_Ekko" },
  { id: 24, label: 'Fiddlesticks', image: './src/images/unit_icons/TFT16_Fiddlesticks.jpg', logicalname: "TFT16_Fiddlesticks" },
  { id: 25, label: 'Fizz', image: './src/images/unit_icons/TFT16_Fizz.jpg', logicalname: "TFT16_Fizz" },
  { id: 26, label: 'Galio', image: './src/images/unit_icons/TFT16_Galio.jpg', logicalname: "TFT16_Galio" },
  { id: 27, label: 'Gangplank', image: './src/images/unit_icons/TFT16_Gangplank.jpg', logicalname: "TFT16_Gangplank" },
  { id: 28, label: 'Garen', image: './src/images/unit_icons/TFT16_Garen.jpg', logicalname: "TFT16_Garen" },
  { id: 29, label: 'Graves', image: './src/images/unit_icons/TFT16_Graves.jpg', logicalname: "TFT16_Graves" },
  { id: 30, label: 'Gwen', image: './src/images/unit_icons/TFT16_Gwen.jpg', logicalname: "TFT16_Gwen" },
  { id: 31, label: 'Illaoi', image: './src/images/unit_icons/TFT16_Illaoi.jpg', logicalname: "TFT16_Illaoi" },
  { id: 32, label: 'Jarvan IV', image: './src/images/unit_icons/TFT16_JarvanIV.jpg', logicalname: "TFT16_JarvanIV" },
  { id: 33, label: 'Jhin', image: './src/images/unit_icons/TFT16_Jhin.jpg', logicalname: "TFT16_Jhin" },
  { id: 34, label: 'Jinx', image: './src/images/unit_icons/TFT16_Jinx.jpg', logicalname: "TFT16_Jinx" },
  { id: 35, label: 'Kaisa', image: './src/images/unit_icons/TFT16_Kaisa.jpg', logicalname: "TFT16_Kaisa" },
  { id: 36, label: 'Kalista', image: './src/images/unit_icons/TFT16_Kalista.jpg', logicalname: "TFT16_Kalista" },
  { id: 37, label: 'Kennen', image: './src/images/unit_icons/TFT16_Kennen.jpg', logicalname: "TFT16_Kennen" },
  { id: 38, label: 'Kindred', image: './src/images/unit_icons/TFT16_Kindred.jpg', logicalname: "TFT16_Kindred" },
  { id: 39, label: 'Kobuko & Yuumi', image: './src/images/unit_icons/tft16_kobuko.jpg', logicalname: "TFT16_KobukoAndYuumi" },
  { id: 40, label: 'Kogmaw', image: './src/images/unit_icons/TFT16_Kogmaw.jpg', logicalname: "TFT16_Kogmaw" },
  { id: 41, label: 'Leblanc', image: './src/images/unit_icons/TFT16_Leblanc.jpg', logicalname: "TFT16_Leblanc" },
  { id: 42, label: 'Leona', image: './src/images/unit_icons/TFT16_Leona.jpg', logicalname: "TFT16_Leona" },
  { id: 43, label: 'Lissandra', image: './src/images/unit_icons/TFT16_Lissandra.jpg', logicalname: "TFT16_Lissandra" },
  { id: 44, label: 'Loris', image: './src/images/unit_icons/TFT16_Loris.jpg', logicalname: "TFT16_Loris" },
  { id: 45, label: 'Lucian & Senna', image: './src/images/unit_icons/tft16_lucian.jpg', logicalname: "TFT16_LucianAndSenna" },
  { id: 46, label: 'Lulu', image: './src/images/unit_icons/TFT16_Lulu.jpg', logicalname: "TFT16_Lulu" },
  { id: 47, label: 'Lux', image: './src/images/unit_icons/TFT16_Lux.jpg', logicalname: "TFT16_Lux" },
  { id: 48, label: 'Malzahar', image: './src/images/unit_icons/TFT16_Malzahar.jpg', logicalname: "TFT16_Malzahar" },
  { id: 49, label: 'Mel', image: './src/images/unit_icons/TFT16_Mel.jpg', logicalname: "TFT16_Mel" },
  { id: 50, label: 'Milio', image: './src/images/unit_icons/TFT16_Milio.jpg', logicalname: "TFT16_Milio" },
  { id: 51, label: 'Miss Fortune', image: './src/images/unit_icons/TFT16_MissFortune.jpg', logicalname: "TFT16_MissFortune" },
  { id: 52, label: 'Nasus', image: './src/images/unit_icons/TFT16_Nasus.jpg', logicalname: "TFT16_Nasus" },
  { id: 53, label: 'Nautilus', image: './src/images/unit_icons/TFT16_Nautilus.jpg', logicalname: "TFT16_Nautilus" },
  { id: 54, label: 'Neeko', image: './src/images/unit_icons/TFT16_Neeko.jpg', logicalname: "TFT16_Neeko" },
  { id: 55, label: 'Nidalee', image: './src/images/unit_icons/TFT16_Nidalee.jpg', logicalname: "TFT16_Nidalee" },
  { id: 56, label: 'Orianna', image: './src/images/unit_icons/TFT16_Orianna.jpg', logicalname: "TFT16_Orianna" },
  { id: 57, label: 'Ornn', image: './src/images/unit_icons/TFT16_Ornn.jpg', logicalname: "TFT16_Ornn" },
  { id: 58, label: 'Poppy', image: './src/images/unit_icons/TFT16_Poppy.jpg', logicalname: "TFT16_Poppy" },
  { id: 59, label: 'Qiyana', image: './src/images/unit_icons/TFT16_Qiyana.jpg', logicalname: "TFT16_Qiyana" },
  { id: 60, label: 'RekSai', image: './src/images/unit_icons/TFT16_RekSai.jpg', logicalname: "TFT16_RekSai" },
  { id: 61, label: 'Renekton', image: './src/images/unit_icons/TFT16_Renekton.jpg', logicalname: "TFT16_Renekton" },
  { id: 62, label: 'Rift Herald', image: './src/images/unit_icons/TFT16_RiftHerald.jpg', logicalname: "TFT16_RiftHerald" },
  { id: 63, label: 'Rumble', image: './src/images/unit_icons/TFT16_Rumble.jpg', logicalname: "TFT16_Rumble" },
  { id: 64, label: 'Ryze', image: './src/images/unit_icons/TFT16_Ryze.jpg', logicalname: "TFT16_Ryze" },
  { id: 65, label: 'Sejuani', image: './src/images/unit_icons/TFT16_Sejuani.jpg', logicalname: "TFT16_Sejuani" },
  { id: 66, label: 'Seraphine', image: './src/images/unit_icons/TFT16_Seraphine.jpg', logicalname: "TFT16_Seraphine" },
  { id: 67, label: 'Sett', image: './src/images/unit_icons/TFT16_Sett.jpg', logicalname: "TFT16_Sett" },
  { id: 68, label: 'Shen', image: './src/images/unit_icons/TFT16_Shen.jpg', logicalname: "TFT16_Shen" },
  { id: 69, label: 'Shyvana', image: './src/images/unit_icons/TFT16_Shyvana.jpg', logicalname: "TFT16_Shyvana" },
  { id: 70, label: 'Singed', image: './src/images/unit_icons/TFT16_Singed.jpg', logicalname: "TFT16_Singed" },
  { id: 71, label: 'Sion', image: './src/images/unit_icons/TFT16_Sion.jpg', logicalname: "TFT16_Sion" },
  { id: 72, label: 'Skarner', image: './src/images/unit_icons/TFT16_Skarner.jpg', logicalname: "TFT16_Skarner" },
  { id: 73, label: 'Sona', image: './src/images/unit_icons/TFT16_Sona.jpg', logicalname: "TFT16_Sona" },
  { id: 74, label: 'Swain', image: './src/images/unit_icons/TFT16_Swain.jpg', logicalname: "TFT16_Swain" },
  { id: 75, label: 'Sylas', image: './src/images/unit_icons/TFT16_Sylas.jpg', logicalname: "TFT16_Sylas" },
  { id: 76, label: 'T-Hex', image: './src/images/unit_icons/tft16_thex.jpg', logicalname: "TFT16_T-Hex" },
  { id: 77, label: 'Tahm Kench', image: './src/images/unit_icons/TFT16_TahmKench.jpg', logicalname: "TFT16_TahmKench" },
  { id: 78, label: 'Taric', image: './src/images/unit_icons/TFT16_Taric.jpg', logicalname: "TFT16_Taric" },
  { id: 79, label: 'Teemo', image: './src/images/unit_icons/TFT16_Teemo.jpg', logicalname: "TFT16_Teemo" },
  { id: 80, label: 'Thresh', image: './src/images/unit_icons/TFT16_Thresh.jpg', logicalname: "TFT16_Thresh" },
  { id: 81, label: 'Tibbers', image: './src/images/unit_icons/tft16_annietibbers.jpg', logicalname: "TFT16_Tibbers" },
  { id: 82, label: 'Tristana', image: './src/images/unit_icons/TFT16_Tristana.jpg', logicalname: "TFT16_Tristana" },
  { id: 83, label: 'Tryndamere', image: './src/images/unit_icons/TFT16_Tryndamere.jpg', logicalname: "TFT16_Tryndamere" },
  { id: 84, label: 'Twisted Fate', image: './src/images/unit_icons/TFT16_TwistedFate.jpg', logicalname: "TFT16_TwistedFate" },
  { id: 85, label: 'Vayne', image: './src/images/unit_icons/TFT16_Vayne.jpg', logicalname: "TFT16_Vayne" },
  { id: 86, label: 'Veigar', image: './src/images/unit_icons/TFT16_Veigar.jpg', logicalname: "TFT16_Veigar" },
  { id: 87, label: 'Vi', image: './src/images/unit_icons/TFT16_Vi.jpg', logicalname: "TFT16_Vi" },
  { id: 88, label: 'Viego', image: './src/images/unit_icons/TFT16_Viego.jpg', logicalname: "TFT16_Viego" },
  { id: 89, label: 'Volibear', image: './src/images/unit_icons/TFT16_Volibear.jpg', logicalname: "TFT16_Volibear" },
  { id: 90, label: 'Warwick', image: './src/images/unit_icons/TFT16_Warwick.jpg', logicalname: "TFT16_Warwick" },
  { id: 91, label: 'Wukong', image: './src/images/unit_icons/TFT16_Wukong.jpg', logicalname: "TFT16_Wukong" },
  { id: 92, label: 'Xerath', image: './src/images/unit_icons/TFT16_Xerath.jpg', logicalname: "TFT16_Xerath" },
  { id: 93, label: 'Xin Zhao', image: './src/images/unit_icons/TFT16_XinZhao.jpg', logicalname: "TFT16_XinZhao" },
  { id: 94, label: 'Yasuo', image: './src/images/unit_icons/TFT16_Yasuo.jpg', logicalname: "TFT16_Yasuo" },
  { id: 95, label: 'Yone', image: './src/images/unit_icons/TFT16_Yone.jpg', logicalname: "TFT16_Yone" },
  { id: 96, label: 'Yorick', image: './src/images/unit_icons/TFT16_Yorick.jpg', logicalname: "TFT16_Yorick" },
  { id: 97, label: 'Yunara', image: './src/images/unit_icons/TFT16_Yunara.jpg', logicalname: "TFT16_Yunara" },
  { id: 98, label: 'Zaahen', image: './src/images/unit_icons/TFT16_Zaahen.jpg', logicalname: "TFT16_Zaahen" },
  { id: 99, label: 'Ziggs', image: './src/images/unit_icons/TFT16_Ziggs.jpg', logicalname: "TFT16_Ziggs" },
  { id: 100, label: 'Zilean', image: './src/images/unit_icons/TFT16_Zilean.jpg', logicalname: "TFT16_Zilean" },
  { id: 101, label: 'Zoe', image: './src/images/unit_icons/TFT16_Zoe.jpg', logicalname: "TFT16_Zoe" },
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