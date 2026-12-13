import router from '@ohos.router';
import promptAction from '@ohos.promptAction';
import { Destination, TravelRepository, Trip } from '../model/TravelModels';
import { AppColors } from '../common/AppColors';

@Preview
@Component
export struct TripTab {
  @StorageLink('travel_favorite_ids') favoriteRaw: string = '';

  private getFavorites(): Destination[] {
    let ids: number[] = [];
    try {
      ids = JSON.parse(this.favoriteRaw) as number[];
    } catch (e) {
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

  build() {
    Scroll() {
      Column() {
        Text('我的行程')
          .fontSize(24)
          .fontWeight(FontWeight.Bold)
          .fontColor(AppColors.TextMain)
          .width('100%')
          .padding({ left: 16, top: 18, bottom: 12 })

        Row() {
          Column() {
            Text('2')
              .fontSize(22)
              .fontWeight(FontWeight.Bold)
              .fontColor(AppColors.Primary)
            Text('即将出行')
              .fontSize(12)
              .fontColor(AppColors.TextSub)
          }
          .layoutWeight(1)
          .backgroundColor(AppColors.Card)
          .borderRadius(12)
          .padding(14)

          Column() {
            Text('4')
              .fontSize(22)
              .fontWeight(FontWeight.Bold)
              .fontColor(AppColors.Accent)
            Text('走过的城市')
              .fontSize(12)
              .fontColor(AppColors.TextSub)
          }
          .layoutWeight(1)
          .backgroundColor(AppColors.Card)
          .borderRadius(12)
          .padding(14)
          .margin({ left: 10 })
        }
        .width('100%')
        .padding({ left: 16, right: 16 })
        .margin({ bottom: 20 })

        Text('行程列表')
          .fontSize(17)
          .fontWeight(FontWeight.Bold)
          .fontColor(AppColors.TextMain)
          .width('100%')
          .padding({ left: 16, bottom: 10 })

        Column() {
          ForEach(TravelRepository.trips, (trip: Trip) => {
            Column() {
              Row() {
                Image(trip.image)
                  .width(96)
                  .height(84)
                  .borderRadius(10)
                  .objectFit(ImageFit.Cover)
                Column() {
                  Text(trip.title)
                    .fontSize(15)
                    .fontWeight(FontWeight.Bold)
                    .fontColor(AppColors.TextMain)
                  Text(trip.date)
                    .fontSize(12)
                    .fontColor(AppColors.TextSub)
                    .margin({ top: 6 })
                  Text(trip.status + '  ·  ' + trip.people + ' 人同行')
                    .fontSize(11)
                    .fontColor(trip.status === '待出行' ? AppColors.Primary : AppColors.TextSub)
                    .margin({ top: 6 })
                }
                .alignItems(HorizontalAlign.Start)
                .layoutWeight(1)
                .padding({ left: 12 })
              }
              .width('100%')
            }
            .padding(10)
            .backgroundColor(AppColors.Card)
            .borderRadius(12)
            .margin({ bottom: 10 })
            .onClick(() => {
              promptAction.showToast({ message: '行程详情：' + trip.title });
            })
          }, (trip: Trip) => trip.id.toString())
        }
        .width('100%')
        .padding({ left: 16, right: 16 })
        .margin({ bottom: 20 })

        Text('我的收藏')
          .fontSize(17)
          .fontWeight(FontWeight.Bold)
          .fontColor(AppColors.TextMain)
          .width('100%')
          .padding({ left: 16, bottom: 10 })

        if (this.getFavorites().length === 0) {
          Column() {
            Text('🤍')
              .fontSize(36)
            Text('还没有收藏的目的地')
              .fontSize(13)
              .fontColor(AppColors.TextSub)
              .margin({ top: 10 })
            Text('去首页点亮爱心，把喜欢的地方收进来')
              .fontSize(11)
              .fontColor(AppColors.TextSub)
              .margin({ top: 4 })
          }
          .width('100%')
          .padding(30)
          .backgroundColor(AppColors.Card)
          .borderRadius(12)
        } else {
          Column() {
            ForEach(this.getFavorites(), (item: Destination) => {
              Row() {
                Image(item.image)
                  .width(72)
                  .height(60)
                  .borderRadius(8)
                  .objectFit(ImageFit.Cover)
                Column() {
                  Text(item.name)
                    .fontSize(14)
                    .fontWeight(FontWeight.Bold)
                    .fontColor(AppColors.TextMain)
                  Text(item.province + ' · ⭐' + item.rating.toFixed(1))
                    .fontSize(11)
                    .fontColor(AppColors.TextSub)
                    .margin({ top: 6 })
                }
                .alignItems(HorizontalAlign.Start)
                .layoutWeight(1)
                .padding({ left: 12 })
                Text('›')
                  .fontSize(22)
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
