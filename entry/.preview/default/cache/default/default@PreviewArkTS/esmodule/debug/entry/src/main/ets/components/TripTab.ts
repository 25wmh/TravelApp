if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface TripTab_Params {
    favoriteRaw?: string;
}
import router from "@ohos:router";
import promptAction from "@ohos:promptAction";
import { TravelRepository } from "@normalized:N&&&entry/src/main/ets/model/TravelModels&";
import type { Destination, Trip } from "@normalized:N&&&entry/src/main/ets/model/TravelModels&";
import { AppColors } from "@normalized:N&&&entry/src/main/ets/common/AppColors&";
export class TripTab extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__favoriteRaw = this.createStorageLink('travel_favorite_ids', '', "favoriteRaw");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: TripTab_Params) {
    }
    updateStateVars(params: TripTab_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__favoriteRaw.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__favoriteRaw.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __favoriteRaw: ObservedPropertyAbstractPU<string>;
    get favoriteRaw() {
        return this.__favoriteRaw.get();
    }
    set favoriteRaw(newValue: string) {
        this.__favoriteRaw.set(newValue);
    }
    private getFavorites(): Destination[] {
        let ids: number[] = [];
        try {
            ids = JSON.parse(this.favoriteRaw) as number[];
        }
        catch (e) {
            ids = [];
        }
        const list: Destination[] = [];
        for (const id of ids) {
            const dest: Destination | undefined = TravelRepository.getById(id);
            if (dest !== undefined) {
                list.push(dest);
            }
        }
        return list;
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create();
            Scroll.debugLine("entry/src/main/ets/components/TripTab.ets(29:5)", "entry");
            Scroll.scrollBar(BarState.Off);
            Scroll.width('100%');
            Scroll.height('100%');
            Scroll.backgroundColor(AppColors.Background);
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/components/TripTab.ets(30:7)", "entry");
            Column.width('100%');
            Column.padding({ bottom: 24 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('我的行程');
            Text.debugLine("entry/src/main/ets/components/TripTab.ets(31:9)", "entry");
            Text.fontSize(24);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppColors.TextMain);
            Text.width('100%');
            Text.padding({ left: 16, top: 18, bottom: 12 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/components/TripTab.ets(38:9)", "entry");
            Row.width('100%');
            Row.padding({ left: 16, right: 16 });
            Row.margin({ bottom: 20 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/components/TripTab.ets(39:11)", "entry");
            Column.layoutWeight(1);
            Column.backgroundColor(AppColors.Card);
            Column.borderRadius(12);
            Column.padding(14);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('2');
            Text.debugLine("entry/src/main/ets/components/TripTab.ets(40:13)", "entry");
            Text.fontSize(22);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppColors.Primary);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('即将出行');
            Text.debugLine("entry/src/main/ets/components/TripTab.ets(44:13)", "entry");
            Text.fontSize(12);
            Text.fontColor(AppColors.TextSub);
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/components/TripTab.ets(53:11)", "entry");
            Column.layoutWeight(1);
            Column.backgroundColor(AppColors.Card);
            Column.borderRadius(12);
            Column.padding(14);
            Column.margin({ left: 10 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('4');
            Text.debugLine("entry/src/main/ets/components/TripTab.ets(54:13)", "entry");
            Text.fontSize(22);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppColors.Accent);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('走过的城市');
            Text.debugLine("entry/src/main/ets/components/TripTab.ets(58:13)", "entry");
            Text.fontSize(12);
            Text.fontColor(AppColors.TextSub);
        }, Text);
        Text.pop();
        Column.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('行程列表');
            Text.debugLine("entry/src/main/ets/components/TripTab.ets(72:9)", "entry");
            Text.fontSize(17);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppColors.TextMain);
            Text.width('100%');
            Text.padding({ left: 16, bottom: 10 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/components/TripTab.ets(79:9)", "entry");
            Column.width('100%');
            Column.padding({ left: 16, right: 16 });
            Column.margin({ bottom: 20 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = _item => {
                const trip = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create();
                    Column.debugLine("entry/src/main/ets/components/TripTab.ets(81:13)", "entry");
                    Column.padding(10);
                    Column.backgroundColor(AppColors.Card);
                    Column.borderRadius(12);
                    Column.margin({ bottom: 10 });
                    Column.onClick(() => {
                        promptAction.showToast({ message: '行程详情：' + trip.title });
                    });
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create();
                    Row.debugLine("entry/src/main/ets/components/TripTab.ets(82:15)", "entry");
                    Row.width('100%');
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Image.create(trip.image);
                    Image.debugLine("entry/src/main/ets/components/TripTab.ets(83:17)", "entry");
                    Image.width(96);
                    Image.height(84);
                    Image.borderRadius(10);
                    Image.objectFit(ImageFit.Cover);
                }, Image);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create();
                    Column.debugLine("entry/src/main/ets/components/TripTab.ets(88:17)", "entry");
                    Column.alignItems(HorizontalAlign.Start);
                    Column.layoutWeight(1);
                    Column.padding({ left: 12 });
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(trip.title);
                    Text.debugLine("entry/src/main/ets/components/TripTab.ets(89:19)", "entry");
                    Text.fontSize(15);
                    Text.fontWeight(FontWeight.Bold);
                    Text.fontColor(AppColors.TextMain);
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(trip.date);
                    Text.debugLine("entry/src/main/ets/components/TripTab.ets(93:19)", "entry");
                    Text.fontSize(12);
                    Text.fontColor(AppColors.TextSub);
                    Text.margin({ top: 6 });
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(trip.status + '  ·  ' + trip.people + ' 人同行');
                    Text.debugLine("entry/src/main/ets/components/TripTab.ets(97:19)", "entry");
                    Text.fontSize(11);
                    Text.fontColor(trip.status === '待出行' ? AppColors.Primary : AppColors.TextSub);
                    Text.margin({ top: 6 });
                }, Text);
                Text.pop();
                Column.pop();
                Row.pop();
                Column.pop();
            };
            this.forEachUpdateFunction(elmtId, TravelRepository.trips, forEachItemGenFunction, (trip: Trip) => trip.id.toString(), false, false);
        }, ForEach);
        ForEach.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('我的收藏');
            Text.debugLine("entry/src/main/ets/components/TripTab.ets(121:9)", "entry");
            Text.fontSize(17);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppColors.TextMain);
            Text.width('100%');
            Text.padding({ left: 16, bottom: 10 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.getFavorites().length === 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/components/TripTab.ets(129:11)", "entry");
                        Column.width('100%');
                        Column.padding(30);
                        Column.backgroundColor(AppColors.Card);
                        Column.borderRadius(12);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('🤍');
                        Text.debugLine("entry/src/main/ets/components/TripTab.ets(130:13)", "entry");
                        Text.fontSize(36);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('还没有收藏的目的地');
                        Text.debugLine("entry/src/main/ets/components/TripTab.ets(132:13)", "entry");
                        Text.fontSize(13);
                        Text.fontColor(AppColors.TextSub);
                        Text.margin({ top: 10 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('去首页点亮爱心，把喜欢的地方收进来');
                        Text.debugLine("entry/src/main/ets/components/TripTab.ets(136:13)", "entry");
                        Text.fontSize(11);
                        Text.fontColor(AppColors.TextSub);
                        Text.margin({ top: 4 });
                    }, Text);
                    Text.pop();
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/components/TripTab.ets(146:11)", "entry");
                        Column.width('100%');
                        Column.padding({ left: 16, right: 16 });
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const item = _item;
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Row.create();
                                Row.debugLine("entry/src/main/ets/components/TripTab.ets(148:15)", "entry");
                                Row.width('100%');
                                Row.padding(10);
                                Row.backgroundColor(AppColors.Card);
                                Row.borderRadius(12);
                                Row.margin({ bottom: 8 });
                                Row.onClick(() => {
                                    router.pushUrl({ url: 'pages/DetailPage', params: { id: item.id } });
                                });
                            }, Row);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Image.create(item.image);
                                Image.debugLine("entry/src/main/ets/components/TripTab.ets(149:17)", "entry");
                                Image.width(72);
                                Image.height(60);
                                Image.borderRadius(8);
                                Image.objectFit(ImageFit.Cover);
                            }, Image);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Column.create();
                                Column.debugLine("entry/src/main/ets/components/TripTab.ets(154:17)", "entry");
                                Column.alignItems(HorizontalAlign.Start);
                                Column.layoutWeight(1);
                                Column.padding({ left: 12 });
                            }, Column);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(item.name);
                                Text.debugLine("entry/src/main/ets/components/TripTab.ets(155:19)", "entry");
                                Text.fontSize(14);
                                Text.fontWeight(FontWeight.Bold);
                                Text.fontColor(AppColors.TextMain);
                            }, Text);
                            Text.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(item.province + ' · ⭐' + item.rating.toFixed(1));
                                Text.debugLine("entry/src/main/ets/components/TripTab.ets(159:19)", "entry");
                                Text.fontSize(11);
                                Text.fontColor(AppColors.TextSub);
                                Text.margin({ top: 6 });
                            }, Text);
                            Text.pop();
                            Column.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create('›');
                                Text.debugLine("entry/src/main/ets/components/TripTab.ets(167:17)", "entry");
                                Text.fontSize(22);
                                Text.fontColor(AppColors.TextSub);
                            }, Text);
                            Text.pop();
                            Row.pop();
                        };
                        this.forEachUpdateFunction(elmtId, this.getFavorites(), forEachItemGenFunction, (item: Destination) => item.id.toString(), false, false);
                    }, ForEach);
                    ForEach.pop();
                    Column.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
        Scroll.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
if (getPreviewComponentFlag()) {
    storePreviewComponents(1, "TripTab", new TripTab(undefined, {}));
    previewComponent();
}
else {
}
