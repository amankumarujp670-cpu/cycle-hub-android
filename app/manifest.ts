import type {MetadataRoute} from "next";
export default function manifest():MetadataRoute.Manifest{
 return {name:"CYCLE HUB",short_name:"CYCLE HUB",description:"Sport-inspired bicycle shopping by CYCLE HUB",start_url:"/",display:"standalone",background_color:"#071426",theme_color:"#071426",orientation:"portrait",icons:[]};
}
