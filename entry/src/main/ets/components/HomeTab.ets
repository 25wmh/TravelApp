import router from '@ohos.router';
import promptAction from '@ohos.promptAction';
import { Category, Destination, TravelRepository, TravelNote } from '../model/TravelModels';
import { AppColors } from '../common/AppColors';
import { DestinationCard } from './DestinationCard';

@Preview
@Component
export struct HomeTab {
  @State keyword: string = '';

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

  @Builder
  sectionHeader(title: string, subtitle: string) {
    Row() {
      Text(title)
        .fontSize(18)
        .fontWeight(FontWeight.Bold)
        .fontColor(AppColors.TextMain)
      Blank()
      Text(subtitle)
        .fontSize(12)
        .fontColor(AppColors.TextSub)
        .onClick(() => {
          promptAction.showToast({ message: '更多精彩即将上线' });
        })
    }
    .width('100%')
    .padding({ left: 16, right: 16 })
  }

  build() {
    Scroll() {
      Column() {
        Row() {
          Column() {
            Text('下午好，旅行者 👋')
              .fontSize(13)
              .fontColor(AppColors.TextSub)
            Text('去哪儿，发现好风景')
              .fontSize(22)
              .fontWeight(FontWeight.Bold)
              .fontColor(AppColors.TextMain)
              .margin({ top: 4 })
          }
          .alignItems(HorizontalAlign.Start)

          Blank()

          Text('🧑‍✈️')
            .fontSize(28)
            .width(44)
            .height(44)
            .textAlign(TextAlign.Center)
            .backgroundColor(AppColors.PrimaryLight)
            .borderRadius(22)
        }
        .width('100%')
        .padding({ left: 16, right: 16, top: 18, bottom: 12 })

        Column() {
          Row() {
            Text('🔍')
              .fontSize(18)
              .margin({ left: 12 })
            TextInput({ placeholder: '搜索目的地、城市或标签' })
              .placeholderColor(AppColors.TextSub)
              .fontSize(14)
              .backgroundColor(Color.Transparent)
              .border({ width: 0 })
              .height(42)
              .layoutWeight(1)
              .onChange((value: string) => {
                this.keyword = value;
              })
          }
          .width('100%')
          .height(44)
          .backgroundColor(AppColors.Card)
          .borderRadius(22)
        }
        .width('100%')
        .padding({ left: 16, right: 16 })
        .margin({ bottom: 16 })

        if (this.keyword.trim().length > 0) {
          this.sectionHeader('搜索结果', '共 ' + this.getResults().length + ' 个目的地')
          Column() {
            ForEach(this.getResults(), (item: Destination) => {
              Row() {
                Image(item.image)
                  .width(80)
                  .height(64)
                  .borderRadius(10)
                  .objectFit(ImageFit.Cover)
                Column() {
                  Text(item.name)
                    .fontSize(15)
                    .fontWeight(FontWeight.Bold)
                    .fontColor(AppColors.TextMain)
                  Text(item.province + ' · ' + item.category + ' · ⭐' + item.rating.toFixed(1))
                    .fontSize(12)
                    .fontColor(AppColors.TextSub)
                    .margin({ top: 6 })
                }
                .alignItems(HorizontalAlign.Start)
                .layoutWeight(1)
                .padding({ left: 12 })
                Text('›')
                  .fontSize(24)
                  .fontColor(AppColors.TextSub)
              }
              .width('100%')
              .padding(10)
              .backgroundColor(AppColors.Card)
              .borderRadius(12)
              .margin({ bottom: 8 })
              .onClick(() => {
                router.pushUrl({ url: 'pages/DetailPage', params: { id: item.id } });
              })
            }, (item: Destination) => item.id.toString())
          }
          .width('100%')
          .padding({ left: 16, right: 16 })
        } else {
          Column() {
            Swiper() {
            ForEach(this.getBanners(), (item: Destination) => {
              Stack() {
                Image(item.image)
                  .width('100%')
                  .height(170)
                  .objectFit(ImageFit.Cover)
                Column() {
                  Text(item.name)
                    .fontSize(20)
                    .fontWeight(FontWeight.Bold)
                    .fontColor(Color.White)
                  Text(item.tags.join('  ·  '))
                    .fontSize(12)
                    .fontColor('#EEEEEE')
                    .margin({ top: 6 })
                }
                .alignItems(HorizontalAlign.Start)
                .padding(16)
                .width('100%')
                .height('100%')
                .justifyContent(FlexAlign.End)
              }
              .width('100%')
              .height(170)
              .borderRadius(16)
              .onClick(() => {
                router.pushUrl({ url: 'pages/DetailPage', params: { id: item.id } });
              })
            }, (item: Destination) => 'banner' + item.id.toString())
          }
          .width('100%')
          .height(170)
          .autoPlay(true)
          .interval(3500)
          .loop(true)
          .indicator(true)
          }
          .width('100%')
          .padding({ left: 16, right: 16 })
          .margin({ bottom: 20 })

          Scroll() {
            Row({ space: 16 }) {
              ForEach(TravelRepository.categories, (item: Category) => {
                Column() {
                  Text(item.icon)
                    .fontSize(28)
                    .width(54)
                    .height(54)
                    .textAlign(TextAlign.Center)
                    .backgroundColor(AppColors.PrimaryLight)
                    .borderRadius(27)
                  Text(item.name)
                    .fontSize(12)
                    .fontColor(AppColors.TextSub)
                    .margin({ top: 6 })
                }
                .width(54)
                .onClick(() => {
                  this.keyword = item.name;
                })
              }, (item: Category) => item.name)
            }
            .padding({ left: 16, right: 16, bottom: 4 })
          }
          .scrollable(ScrollDirection.Horizontal)
          .scrollBar(BarState.Off)
          .width('100%')

          this.sectionHeader('热门目的地', '查看全部 ›')
          Grid() {
            ForEach(TravelRepository.destinations, (item: Destination) => {
              GridItem() {
                DestinationCard({ destination: item })
              }
            }, (item: Destination) => item.id.toString())
          }
          .columnsTemplate('1fr 1fr')
          .columnsGap(10)
          .rowsGap(10)
          .width('100%')
          .height(Math.ceil(TravelRepository.destinations.length / 2) * 240)
          .padding({ left: 16, right: 16 })
          .margin({ top: 12, bottom: 20 })

          this.sectionHeader('旅行灵感', '更多 ›')
          Column() {
            ForEach(TravelRepository.notes, (note: TravelNote) => {
              Row() {
                Image(note.image)
                  .width(88)
                  .height(72)
                  .borderRadius(10)
                  .objectFit(ImageFit.Cover)
                Column() {
                  Text(note.title)
                    .fontSize(14)
                    .fontWeight(FontWeight.Medium)
                    .fontColor(AppColors.TextMain)
                    .maxLines(2)
                  Text(note.avatar + ' ' + note.author + '   ❤ ' + note.likes)
                    .fontSize(11)
                    .fontColor(AppColors.TextSub)
                    .margin({ top: 8 })
                }
                .alignItems(HorizontalAlign.Start)
                .layoutWeight(1)
                .padding({ left: 12 })
              }
              .width('100%')
              .padding(8)
              .margin({ bottom: 8 })
              .onClick(() => {
                router.pushUrl({ url: 'pages/DetailPage', params: { id: note.destinationId } });
              })
            }, (note: TravelNote) => note.id.toString())
          }
          .width('100%')
          .padding({ left: 12, right: 12 })
        }
      }
      .width('100%')
      .padding({ bottom: 24 })
    }
    .scrollBar(BarState.Off)
    .width('100%')
    .height('100%')
    .backgroundColor(AppColors.Background)
  }
}
