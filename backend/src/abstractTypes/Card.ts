export default abstract class Card {

    protected set : string;
    protected id : string;


    constructor(set : string, id : string) {
        this.set = set;
        this.id = id;
    }

    //Simple getters/setters
    getSet() : string {
        return this.set;
    };
    getID() : string {
        return this.id;
    };
    getUID() : string {
        return `${this.set} ${this.id}`
    }
 
    //NOTICE: we do not want to save images in local 24/7, ideally when a deck is being used; 
    // we grab all the images in that deck, save it in local; and when we are SURE that the 
    // deck will not be used in the foreseeable future, we delete the images. Each image should
    // be around 1MB, so really we are looking 150 ish MB per User.

    //EFFECTS: Returns a local directory that has the image?
    //TODO
    getImage() :  string {
        return "";
    }; 
    



}