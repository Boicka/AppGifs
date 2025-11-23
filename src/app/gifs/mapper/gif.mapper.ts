import { Gif } from "src/app/interfaces/gif.interface";
import { GiphyItem } from "src/app/interfaces/giphy.interfaces";

export class GifMapper {
    static mapGhphyItemToGif(item: GiphyItem): Gif {
        return {
            id: item.id,
            title: item.title,
            url: item.images.original.url
        };
    }
    
    static mapGhphyItemToGifArray(items: GiphyItem[]): Gif[] {
        return items.map(this.mapGhphyItemToGif)
    }
}