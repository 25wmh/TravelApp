if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface DetailPage_Params {
    destination?: Destination | undefined;
    isFavorite?: boolean;
}
import router from "@ohos:router";
import promptAction from "@ohos:promptAction";
import { TravelRepository } from "@normalized:N&&&entry/src/main/ets/model/TravelModels&";
import type { Destination } from "@normalized:N&&&entry/src/main/ets/model/TravelModels&";
import { AppColors } from "@normalized:N&&&entry/src/main/ets/common/AppColors&";
import { FavoriteService } from "@normalized:N&&&entry/src/main/ets/common/FavoriteService&";
class DetailPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__destination = new ObservedPropertyObjectPU(undefined, this, "destination");
        this.__isFavorite = new ObservedPropertySimplePU(false, this, "isFavorite");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: DetailPage_Params) {
        if (params.destination !== undefined) {
            this.destination = params.destination;
        }
        if (params.isFavorite !== undefined) {
            this.isFavorite = params.isFavorite;
        }
    }
    updateStateVars(params: DetailPage_Params) {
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
    private __destination: ObservedPropertyObjectPU<Destination | undefined>;
    get destination() {
        return this.__destination.get();
    }
    set destination(newValue: Destination | undefined) {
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
        const params: Record<string, number> = router.getParams() as Record<string, number>;
        if (params !== undefined && params.id !== undefined) {
            const dest: Destination | undefined = TravelRepository.getById(params.id);
            this.destination = dest;
            if (dest !== undefined) {
                this.isFavorite = FavoriteService.isFavorite(dest.id);
            }
        }
    }
    detailContent(dest: Destination, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/DetailPage.ets(26:5)", "entry");
            Column.width('100%');
            Column.backgroundColor(AppColors.Background);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create();
            Stack.debugLine("entry/src/main/ets/pages/DetailPage.ets(27:7)", "entry");
            Stack.width('100%');
            Stack.height(300);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create(dest.image);
            Image.debugLine("entry/src/main/ets/pages/DetailPage.ets(28:9)", "entry");
            Image.width('100%');
            Image.height(300);
            Image.objectFit(ImageFit.Cover);
        }, Image);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/DetailPage.ets(33:9)", "entry");
            Row.width('100%');
            Row.padding({ left: 16, right: 16, top: 16 });
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('‹');
            Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(34:11)", "entry");
            Text.fontSize(34);
            Text.fontColor(Color.White);
            Text.width(38);
            Text.height(38);
            Text.textAlign(TextAlign.Center);
            Text.backgroundColor('#66000000');
            Text.borderRadius(19);
            Text.onClick(() => {
                router.back();
            });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
            Blank.debugLine("entry/src/main/ets/pages/DetailPage.ets(45:11)", "entry");
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('分享');
            Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(46:11)", "entry");
            Text.fontSize(13);
            Text.fontColor(Color.White);
            Text.padding({ left: 12, right: 12, top: 8, bottom: 8 });
            Text.backgroundColor('#66000000');
            Text.borderRadius(16);
            Text.onClick(() => {
                promptAction.showToast({ message: '分享链接已复制（演示）' });
            });
        }, Text);
        Text.pop();
        Row.pop();
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/DetailPage.ets(63:7)", "entry");
            Column.width('100%');
            Column.padding({ left: 16, right: 16, top: 18 });
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/DetailPage.ets(64:9)", "entry");
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(dest.name);
            Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(65:11)", "entry");
            Text.fontSize(23);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppColors.TextMain);
            Text.layoutWeight(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('⭐ ' + dest.rating.toFixed(1));
            Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(70:11)", "entry");
            Text.fontSize(15);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppColors.Accent);
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(dest.province + ' · ' + dest.city);
            Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(77:9)", "entry");
            Text.fontSize(13);
            Text.fontColor(AppColors.TextSub);
            Text.margin({ top: 8 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.debugLine("entry/src/main/ets/pages/DetailPage.ets(82:9)", "entry");
            Row.margin({ top: 14 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = _item => {
                const tag = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(tag);
                    Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(84:13)", "entry");
                    Text.fontSize(12);
                    Text.fontColor(AppColors.Primary);
                    Text.backgroundColor(AppColors.PrimaryLight);
                    Text.borderRadius(12);
                    Text.padding({ left: 10, right: 10, top: 5, bottom: 5 });
                }, Text);
                Text.pop();
            };
            this.forEachUpdateFunction(elmtId, dest.tags, forEachItemGenFunction, (tag: string) => tag, false, false);
        }, ForEach);
        ForEach.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/DetailPage.ets(94:9)", "entry");
            Row.width('100%');
            Row.backgroundColor(AppColors.Card);
            Row.borderRadius(14);
            Row.padding(14);
            Row.margin({ top: 20 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/DetailPage.ets(95:11)", "entry");
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('📅');
            Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(96:13)", "entry");
            Text.fontSize(19);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('建议时长');
            Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(98:13)", "entry");
            Text.fontSize(11);
            Text.fontColor(AppColors.TextSub);
            Text.margin({ top: 6 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(dest.duration);
            Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(102:13)", "entry");
            Text.fontSize(13);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor(AppColors.TextMain);
            Text.margin({ top: 2 });
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/DetailPage.ets(110:11)", "entry");
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('🍃');
            Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(111:13)", "entry");
            Text.fontSize(19);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('最佳季节');
            Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(113:13)", "entry");
            Text.fontSize(11);
            Text.fontColor(AppColors.TextSub);
            Text.margin({ top: 6 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(dest.bestSeason);
            Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(117:13)", "entry");
            Text.fontSize(12);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor(AppColors.TextMain);
            Text.margin({ top: 2 });
            Text.maxLines(2);
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/DetailPage.ets(126:11)", "entry");
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('💰');
            Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(127:13)", "entry");
            Text.fontSize(19);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('参考价格');
            Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(129:13)", "entry");
            Text.fontSize(11);
            Text.fontColor(AppColors.TextSub);
            Text.margin({ top: 6 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('¥' + dest.price + ' 起');
            Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(133:13)", "entry");
            Text.fontSize(13);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor('#FF6B4A');
            Text.margin({ top: 2 });
        }, Text);
        Text.pop();
        Column.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('目的地介绍');
            Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(147:9)", "entry");
            Text.fontSize(17);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppColors.TextMain);
            Text.margin({ top: 22, bottom: 10 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(dest.description);
            Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(153:9)", "entry");
            Text.fontSize(14);
            Text.fontColor('#4B5563');
            Text.lineHeight(24);
            Text.width('100%');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('行程亮点');
            Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(159:9)", "entry");
            Text.fontSize(17);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppColors.TextMain);
            Text.margin({ top: 22, bottom: 10 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/DetailPage.ets(165:9)", "entry");
            Column.width('100%');
            Column.backgroundColor(AppColors.Card);
            Column.borderRadius(14);
            Column.padding({ left: 14, right: 14 });
            Column.margin({ bottom: 24 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/DetailPage.ets(166:11)", "entry");
            Row.width('100%');
            Row.padding({ top: 8, bottom: 8 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('✨');
            Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(167:13)", "entry");
            Text.fontSize(16);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('深入当地，体验最地道的风土人情');
            Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(169:13)", "entry");
            Text.fontSize(13);
            Text.fontColor(AppColors.TextMain);
            Text.layoutWeight(1);
            Text.padding({ left: 8 });
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/DetailPage.ets(178:11)", "entry");
            Row.width('100%');
            Row.padding({ top: 8, bottom: 8 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('📷');
            Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(179:13)", "entry");
            Text.fontSize(16);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('精选摄影机位，记录旅途高光时刻');
            Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(181:13)", "entry");
            Text.fontSize(13);
            Text.fontColor(AppColors.TextMain);
            Text.layoutWeight(1);
            Text.padding({ left: 8 });
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/DetailPage.ets(190:11)", "entry");
            Row.width('100%');
            Row.padding({ top: 8, bottom: 8 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('🛋️');
            Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(191:13)", "entry");
            Text.fontSize(16);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('舒适行程安排，留足自由探索时间');
            Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(193:13)", "entry");
            Text.fontSize(13);
            Text.fontColor(AppColors.TextMain);
            Text.layoutWeight(1);
            Text.padding({ left: 8 });
        }, Text);
        Text.pop();
        Row.pop();
        Column.pop();
        Column.pop();
        Column.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/DetailPage.ets(217:5)", "entry");
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor(AppColors.Background);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.destination !== undefined) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Scroll.create();
                        Scroll.debugLine("entry/src/main/ets/pages/DetailPage.ets(219:9)", "entry");
                        Scroll.scrollBar(BarState.Off);
                        Scroll.layoutWeight(1);
                        Scroll.width('100%');
                    }, Scroll);
                    this.detailContent.bind(this)(ObservedObject.GetRawObject(this.destination));
                    Scroll.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.debugLine("entry/src/main/ets/pages/DetailPage.ets(226:9)", "entry");
                        Row.width('100%');
                        Row.padding({ left: 16, right: 16, top: 10, bottom: 16 });
                        Row.backgroundColor(Color.White);
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/DetailPage.ets(227:11)", "entry");
                        Column.width(56);
                        Column.onClick(() => {
                            if (this.destination !== undefined) {
                                this.isFavorite = FavoriteService.toggle(this.destination.id);
                                promptAction.showToast({ message: this.isFavorite ? '已加入收藏' : '已取消收藏' });
                            }
                        });
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.isFavorite ? '❤️' : '🤍');
                        Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(228:13)", "entry");
                        Text.fontSize(22);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('收藏');
                        Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(230:13)", "entry");
                        Text.fontSize(11);
                        Text.fontColor(AppColors.TextSub);
                        Text.margin({ top: 2 });
                    }, Text);
                    Text.pop();
                    Column.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Button.createWithLabel('立即预订  ¥' + this.destination.price);
                        Button.debugLine("entry/src/main/ets/pages/DetailPage.ets(243:11)", "entry");
                        Button.fontSize(16);
                        Button.fontColor(Color.White);
                        Button.backgroundColor(AppColors.Primary);
                        Button.borderRadius(24);
                        Button.layoutWeight(1);
                        Button.height(46);
                        Button.onClick(() => {
                            promptAction.showToast({ message: '预订功能演示，可对接后端接口' });
                        });
                    }, Button);
                    Button.pop();
                    Row.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/DetailPage.ets(258:9)", "entry");
                        Column.width('100%');
                        Column.height('100%');
                        Column.justifyContent(FlexAlign.Center);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('🌍');
                        Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(259:11)", "entry");
                        Text.fontSize(48);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('未找到该目的地');
                        Text.debugLine("entry/src/main/ets/pages/DetailPage.ets(261:11)", "entry");
                        Text.fontSize(16);
                        Text.fontColor(AppColors.TextSub);
                        Text.margin({ top: 12 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Button.createWithLabel('返回首页');
                        Button.debugLine("entry/src/main/ets/pages/DetailPage.ets(265:11)", "entry");
                        Button.margin({ top: 20 });
                        Button.onClick(() => {
                            router.back();
                        });
                    }, Button);
                    Button.pop();
                    Column.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
    static getEntryName(): string {
        return "DetailPage";
    }
}
registerNamedRoute(() => new DetailPage(undefined, {}), "", { bundleName: "com.example.travelapp", moduleName: "entry", pagePath: "pages/DetailPage", pageFullPath: "entry/src/main/ets/pages/DetailPage", integratedHsp: "false", moduleType: "followWithHap" });
