if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface HomeTab_Params {
    keyword?: string;
}
import router from "@ohos:router";
import promptAction from "@ohos:promptAction";
import { TravelRepository } from "@normalized:N&&&entry/src/main/ets/model/TravelModels&";
import type { Category, Destination, TravelNote } from "@normalized:N&&&entry/src/main/ets/model/TravelModels&";
import { AppColors } from "@normalized:N&&&entry/src/main/ets/common/AppColors&";
import { DestinationCard } from "@normalized:N&&&entry/src/main/ets/components/DestinationCard&";
export class HomeTab extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__keyword = new ObservedPropertySimplePU('', this, "keyword");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: HomeTab_Params) {
        if (params.keyword !== undefined) {
            this.keyword = params.keyword;
        }
    }
    updateStateVars(params: HomeTab_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__keyword.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__keyword.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __keyword: ObservedPropertySimplePU<string>;
    get keyword() {
        return this.__keyword.get();
    }
    set keyword(newValue: string) {
        this.__keyword.set(newValue);
    }
    private getResults(): Destination[] {
        if (this.keyword.trim().length === 0) {
            return TravelRepository.destinations;
        }
        const key: string = this.keyword.trim().toLowerCase();
        const results: Destination[] = [];
        for (const item of TravelRepository.destinations) {
            const text: string = (item.name + item.city + item.province + item.category + item.tags.join('')).toLowerCase();
            if (text.indexOf(key) >= 0) {
                results.push(item);
            }
        }
        return results;
    }
    // 首页轮播：全部目的地，新增的 6 个排在前面，打开即可看到新图
    private getBanners(): Destination[] {
        const all: Destination[] = TravelRepository.destinations;
        if (all.length <= 6) {
            return all;
        }
        return all.slice(6).concat(all.slice(0, 6));
    }
    sectionHeader(title: string, subtitle: string, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.padding({ left: 16, right: 16 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(title);
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppColors.TextMain);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(subtitle);
            Text.fontSize(12);
            Text.fontColor(AppColors.TextSub);
            Text.onClick(() => {
                promptAction.showToast({ message: '更多精彩即将上线' });
            });
        }, Text);
        Text.pop();
        Row.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create();
            Scroll.scrollBar(BarState.Off);
            Scroll.width('100%');
            Scroll.height('100%');
            Scroll.backgroundColor(AppColors.Background);
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.padding({ bottom: 24 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.padding({ left: 16, right: 16, top: 18, bottom: 12 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('下午好，旅行者 👋');
            Text.fontSize(13);
            Text.fontColor(AppColors.TextSub);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('去哪儿，发现好风景');
            Text.fontSize(22);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppColors.TextMain);
            Text.margin({ top: 4 });
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('🧑‍✈️');
            Text.fontSize(28);
            Text.width(44);
            Text.height(44);
            Text.textAlign(TextAlign.Center);
            Text.backgroundColor(AppColors.PrimaryLight);
            Text.borderRadius(22);
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.padding({ left: 16, right: 16 });
            Column.margin({ bottom: 16 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.height(44);
            Row.backgroundColor(AppColors.Card);
            Row.borderRadius(22);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('🔍');
            Text.fontSize(18);
            Text.margin({ left: 12 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ placeholder: '搜索目的地、城市或标签' });
            TextInput.placeholderColor(AppColors.TextSub);
            TextInput.fontSize(14);
            TextInput.backgroundColor(Color.Transparent);
            TextInput.border({ width: 0 });
            TextInput.height(42);
            TextInput.layoutWeight(1);
            TextInput.onChange((value: string) => {
                this.keyword = value;
            });
        }, TextInput);
        Row.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.keyword.trim().length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.sectionHeader.bind(this)('搜索结果', '共 ' + this.getResults().length + ' 个目的地');
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.width('100%');
                        Column.padding({ left: 16, right: 16 });
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const item = _item;
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Row.create();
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
                                Image.width(80);
                                Image.height(64);
                                Image.borderRadius(10);
                                Image.objectFit(ImageFit.Cover);
                            }, Image);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Column.create();
                                Column.alignItems(HorizontalAlign.Start);
                                Column.layoutWeight(1);
                                Column.padding({ left: 12 });
                            }, Column);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(item.name);
                                Text.fontSize(15);
                                Text.fontWeight(FontWeight.Bold);
                                Text.fontColor(AppColors.TextMain);
                            }, Text);
                            Text.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(item.province + ' · ' + item.category + ' · ⭐' + item.rating.toFixed(1));
                                Text.fontSize(12);
                                Text.fontColor(AppColors.TextSub);
                                Text.margin({ top: 6 });
                            }, Text);
                            Text.pop();
                            Column.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create('›');
                                Text.fontSize(24);
                                Text.fontColor(AppColors.TextSub);
                            }, Text);
                            Text.pop();
                            Row.pop();
                        };
                        this.forEachUpdateFunction(elmtId, this.getResults(), forEachItemGenFunction, (item: Destination) => item.id.toString(), false, false);
                    }, ForEach);
                    ForEach.pop();
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.width('100%');
                        Column.padding({ left: 16, right: 16 });
                        Column.margin({ bottom: 20 });
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Swiper.create();
                        Swiper.width('100%');
                        Swiper.height(170);
                        Swiper.autoPlay(true);
                        Swiper.interval(3500);
                        Swiper.loop(true);
                        Swiper.indicator(true);
                    }, Swiper);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const item = _item;
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Stack.create();
                                Stack.width('100%');
                                Stack.height(170);
                                Stack.borderRadius(16);
                                Stack.onClick(() => {
                                    router.pushUrl({ url: 'pages/DetailPage', params: { id: item.id } });
                                });
                            }, Stack);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Image.create(item.image);
                                Image.width('100%');
                                Image.height(170);
                                Image.objectFit(ImageFit.Cover);
                            }, Image);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Column.create();
                                Column.alignItems(HorizontalAlign.Start);
                                Column.padding(16);
                                Column.width('100%');
                                Column.height('100%');
                                Column.justifyContent(FlexAlign.End);
                            }, Column);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(item.name);
                                Text.fontSize(20);
                                Text.fontWeight(FontWeight.Bold);
                                Text.fontColor(Color.White);
                            }, Text);
                            Text.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(item.tags.join('  ·  '));
                                Text.fontSize(12);
                                Text.fontColor('#EEEEEE');
                                Text.margin({ top: 6 });
                            }, Text);
                            Text.pop();
                            Column.pop();
                            Stack.pop();
                        };
                        this.forEachUpdateFunction(elmtId, this.getBanners(), forEachItemGenFunction, (item: Destination) => 'banner' + item.id.toString(), false, false);
                    }, ForEach);
                    ForEach.pop();
                    Swiper.pop();
                    Column.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Scroll.create();
                        Scroll.scrollable(ScrollDirection.Horizontal);
                        Scroll.scrollBar(BarState.Off);
                        Scroll.width('100%');
                    }, Scroll);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 16 });
                        Row.padding({ left: 16, right: 16, bottom: 4 });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const item = _item;
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Column.create();
                                Column.width(54);
                                Column.onClick(() => {
                                    this.keyword = item.name;
                                });
                            }, Column);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(item.icon);
                                Text.fontSize(28);
                                Text.width(54);
                                Text.height(54);
                                Text.textAlign(TextAlign.Center);
                                Text.backgroundColor(AppColors.PrimaryLight);
                                Text.borderRadius(27);
                            }, Text);
                            Text.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(item.name);
                                Text.fontSize(12);
                                Text.fontColor(AppColors.TextSub);
                                Text.margin({ top: 6 });
                            }, Text);
                            Text.pop();
                            Column.pop();
                        };
                        this.forEachUpdateFunction(elmtId, TravelRepository.categories, forEachItemGenFunction, (item: Category) => item.name, false, false);
                    }, ForEach);
                    ForEach.pop();
                    Row.pop();
                    Scroll.pop();
                    this.sectionHeader.bind(this)('热门目的地', '查看全部 ›');
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Grid.create();
                        Grid.columnsTemplate('1fr 1fr');
                        Grid.columnsGap(10);
                        Grid.rowsGap(10);
                        Grid.width('100%');
                        Grid.height(Math.ceil(TravelRepository.destinations.length / 2) * 240);
                        Grid.padding({ left: 16, right: 16 });
                        Grid.margin({ top: 12, bottom: 20 });
                    }, Grid);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const item = _item;
                            {
                                const itemCreation2 = (elmtId, isInitialRender) => {
                                    GridItem.create(() => { }, false);
                                };
                                const observedDeepRender = () => {
                                    this.observeComponentCreation2(itemCreation2, GridItem);
                                    {
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            if (isInitialRender) {
                                                let componentCall = new DestinationCard(this, { destination: item }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/components/HomeTab.ets", line: 224, col: 17 });
                                                ViewPU.create(componentCall);
                                                let paramsLambda = () => {
                                                    return {
                                                        destination: item
                                                    };
                                                };
                                                componentCall.paramsGenerator_ = paramsLambda;
                                            }
                                            else {
                                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                                    destination: item
                                                });
                                            }
                                        }, { name: "DestinationCard" });
                                    }
                                    GridItem.pop();
                                };
                                observedDeepRender();
                            }
                        };
                        this.forEachUpdateFunction(elmtId, TravelRepository.destinations, forEachItemGenFunction, (item: Destination) => item.id.toString(), false, false);
                    }, ForEach);
                    ForEach.pop();
                    Grid.pop();
                    this.sectionHeader.bind(this)('旅行灵感', '更多 ›');
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.width('100%');
                        Column.padding({ left: 12, right: 12 });
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const note = _item;
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Row.create();
                                Row.width('100%');
                                Row.padding(8);
                                Row.margin({ bottom: 8 });
                                Row.onClick(() => {
                                    router.pushUrl({ url: 'pages/DetailPage', params: { id: note.destinationId } });
                                });
                            }, Row);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Image.create(note.image);
                                Image.width(88);
                                Image.height(72);
                                Image.borderRadius(10);
                                Image.objectFit(ImageFit.Cover);
                            }, Image);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Column.create();
                                Column.alignItems(HorizontalAlign.Start);
                                Column.layoutWeight(1);
                                Column.padding({ left: 12 });
                            }, Column);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(note.title);
                                Text.fontSize(14);
                                Text.fontWeight(FontWeight.Medium);
                                Text.fontColor(AppColors.TextMain);
                                Text.maxLines(2);
                            }, Text);
                            Text.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(note.avatar + ' ' + note.author + '   ❤ ' + note.likes);
                                Text.fontSize(11);
                                Text.fontColor(AppColors.TextSub);
                                Text.margin({ top: 8 });
                            }, Text);
                            Text.pop();
                            Column.pop();
                            Row.pop();
                        };
                        this.forEachUpdateFunction(elmtId, TravelRepository.notes, forEachItemGenFunction, (note: TravelNote) => note.id.toString(), false, false);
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
