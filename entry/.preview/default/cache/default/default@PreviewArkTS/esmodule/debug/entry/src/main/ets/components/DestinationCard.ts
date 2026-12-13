if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface DestinationCard_Params {
    destination?: Destination;
    isFavorite?: boolean;
}
import router from "@ohos:router";
import type { Destination } from '../model/TravelModels';
import { AppColors } from "@normalized:N&&&entry/src/main/ets/common/AppColors&";
import { FavoriteService } from "@normalized:N&&&entry/src/main/ets/common/FavoriteService&";
export class DestinationCard extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__destination = new SynchedPropertyObjectOneWayPU(params.destination, this, "destination");
        this.__isFavorite = new ObservedPropertySimplePU(false, this, "isFavorite");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: DestinationCard_Params) {
        if (params.isFavorite !== undefined) {
            this.isFavorite = params.isFavorite;
        }
    }
    updateStateVars(params: DestinationCard_Params) {
        this.__destination.reset(params.destination);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__destination.purgeDependencyOnElmtId(rmElmtId);
        this.__isFavorite.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__destination.aboutToBeDeleted();
        this.__isFavorite.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __destination: SynchedPropertySimpleOneWayPU<Destination>;
    get destination() {
        return this.__destination.get();
    }
    set destination(newValue: Destination) {
        this.__destination.set(newValue);
    }
    private __isFavorite: ObservedPropertySimplePU<boolean>;
    get isFavorite() {
        return this.__isFavorite.get();
    }
    set isFavorite(newValue: boolean) {
        this.__isFavorite.set(newValue);
    }
    aboutToAppear(): void {
        this.isFavorite = FavoriteService.isFavorite(this.destination.id);
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create();
            Stack.debugLine("entry/src/main/ets/components/DestinationCard.ets(16:5)", "entry");
            Stack.width('100%');
            Stack.backgroundColor(AppColors.Card);
            Stack.borderRadius(14);
            Stack.shadow({ radius: 8, color: '#14000000', offsetY: 2 });
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/components/DestinationCard.ets(17:7)", "entry");
            Column.width('100%');
            Column.onClick(() => {
                router.pushUrl({ url: 'pages/DetailPage', params: { id: this.destination.id } });
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create();
            Stack.debugLine("entry/src/main/ets/components/DestinationCard.ets(18:9)", "entry");
            Stack.width('100%');
            Stack.height(130);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create(this.destination.image);
            Image.debugLine("entry/src/main/ets/components/DestinationCard.ets(19:11)", "entry");
            Image.width('100%');
            Image.height(130);
            Image.objectFit(ImageFit.Cover);
            Image.borderRadius({ topLeft: 14, topRight: 14 });
        }, Image);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.destination.category);
            Text.debugLine("entry/src/main/ets/components/DestinationCard.ets(25:11)", "entry");
            Text.fontSize(11);
            Text.fontColor(Color.White);
            Text.backgroundColor('#99000000');
            Text.borderRadius(10);
            Text.padding({ left: 8, right: 8, top: 3, bottom: 3 });
            Text.margin({ left: 8, top: 8 });
        }, Text);
        Text.pop();
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/components/DestinationCard.ets(36:9)", "entry");
            Column.padding({ left: 12, right: 12, top: 4, bottom: 12 });
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/components/DestinationCard.ets(37:11)", "entry");
            Row.width('100%');
            Row.margin({ top: 10 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.destination.name);
            Text.debugLine("entry/src/main/ets/components/DestinationCard.ets(38:13)", "entry");
            Text.fontSize(15);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppColors.TextMain);
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
            Blank.debugLine("entry/src/main/ets/components/DestinationCard.ets(44:13)", "entry");
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('⭐ ' + this.destination.rating.toFixed(1));
            Text.debugLine("entry/src/main/ets/components/DestinationCard.ets(45:13)", "entry");
            Text.fontSize(12);
            Text.fontColor(AppColors.Accent);
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.destination.province + ' · ' + this.destination.city);
            Text.debugLine("entry/src/main/ets/components/DestinationCard.ets(52:11)", "entry");
            Text.fontSize(12);
            Text.fontColor(AppColors.TextSub);
            Text.margin({ top: 5 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/components/DestinationCard.ets(57:11)", "entry");
            Row.width('100%');
            Row.margin({ top: 8 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('¥' + this.destination.price);
            Text.debugLine("entry/src/main/ets/components/DestinationCard.ets(58:13)", "entry");
            Text.fontSize(15);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor('#FF6B4A');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(' 起/人');
            Text.debugLine("entry/src/main/ets/components/DestinationCard.ets(62:13)", "entry");
            Text.fontSize(11);
            Text.fontColor(AppColors.TextSub);
        }, Text);
        Text.pop();
        Row.pop();
        Column.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/components/DestinationCard.ets(77:7)", "entry");
            Row.width('100%');
            Row.height(130);
            Row.padding({ left: 8, right: 8, top: 8 });
            Row.alignItems(VerticalAlign.Top);
            Row.hitTestBehavior(HitTestMode.Transparent);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
            Blank.debugLine("entry/src/main/ets/components/DestinationCard.ets(78:9)", "entry");
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.isFavorite ? '❤️' : '🤍');
            Text.debugLine("entry/src/main/ets/components/DestinationCard.ets(79:9)", "entry");
            Text.fontSize(18);
            Text.padding({ left: 5, right: 5, top: 3, bottom: 3 });
            Text.backgroundColor('#CCFFFFFF');
            Text.borderRadius(20);
            Text.onClick(() => {
                const added: boolean = FavoriteService.toggle(this.destination.id);
                this.isFavorite = added;
            });
        }, Text);
        Text.pop();
        Row.pop();
        Stack.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
