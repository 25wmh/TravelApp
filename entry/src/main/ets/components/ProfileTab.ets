import promptAction from '@ohos.promptAction';
import { AppColors } from '../common/AppColors';

interface MenuItem {
  icon: string;
  title: string;
  desc: string;
}

@Preview
@Component
export struct ProfileTab {
  private readonly menus: MenuItem[] = [
    { icon: '📋', title: '我的订单', desc: '查看全部订单' },
    { icon: '❤️', title: '我的收藏', desc: '心愿清单' },
    { icon: '🕐', title: '浏览历史', desc: '最近看过的地方' },
    { icon: '🎫', title: '优惠券', desc: '2 张可用' },
    { icon: '⚙️', title: '设置', desc: '账号与隐私' },
    { icon: 'ℹ️', title: '关于我们', desc: '旅途 v1.0.0' }
  ];

  build() {
    Scroll() {
      Column() {
        Column() {
          Row() {
            Text('🧑‍✈️')
              .fontSize(40)
              .width(72)
              .height(72)
              .textAlign(TextAlign.Center)
              .backgroundColor(AppColors.PrimaryLight)
              .borderRadius(36)

            Column() {
              Text('旅行者')
                .fontSize(19)
                .fontWeight(FontWeight.Bold)
                .fontColor(AppColors.TextMain)
              Text('ID: 10086  ·  热爱每一行风景')
                .fontSize(12)
                .fontColor(AppColors.TextSub)
                .margin({ top: 6 })
            }
            .alignItems(HorizontalAlign.Start)
            .layoutWeight(1)
            .padding({ left: 14 })

            Text('›')
              .fontSize(24)
              .fontColor(AppColors.TextSub)
          }
          .width('100%')
          .padding(18)
        }
        .width('100%')
        .backgroundColor(AppColors.Card)
        .borderRadius(14)
        .margin({ left: 16, right: 16, top: 18, bottom: 16 })

        Row() {
          Column() {
            Text('12')
              .fontSize(20)
              .fontWeight(FontWeight.Bold)
              .fontColor(AppColors.Primary)
            Text('足迹')
              .fontSize(12)
              .fontColor(AppColors.TextSub)
          }
          .layoutWeight(1)

          Column() {
            Text('36')
              .fontSize(20)
              .fontWeight(FontWeight.Bold)
              .fontColor(AppColors.Accent)
            Text('收藏')
              .fontSize(12)
              .fontColor(AppColors.TextSub)
          }
          .layoutWeight(1)

          Column() {
            Text('8')
              .fontSize(20)
              .fontWeight(FontWeight.Bold)
              .fontColor('#FF6B4A')
            Text('游记')
              .fontSize(12)
              .fontColor(AppColors.TextSub)
          }
          .layoutWeight(1)
        }
        .width('100%')
        .backgroundColor(AppColors.Card)
        .borderRadius(14)
        .padding({ top: 16, bottom: 16 })
        .margin({ left: 16, right: 16, bottom: 16 })

        Column() {
          ForEach(this.menus, (item: MenuItem) => {
            Row() {
              Text(item.icon)
                .fontSize(21)
                .width(32)
              Text(item.title)
                .fontSize(15)
                .fontColor(AppColors.TextMain)
                .layoutWeight(1)
                .padding({ left: 8 })
              Text(item.desc)
                .fontSize(12)
                .fontColor(AppColors.TextSub)
              Text('›')
                .fontSize(20)
                .fontColor(AppColors.TextSub)
                .margin({ left: 8 })
            }
            .width('100%')
            .padding({ left: 16, right: 16, top: 14, bottom: 14 })
            .onClick(() => {
              promptAction.showToast({ message: item.title + '（演示功能）' });
            })
            if (item.title !== '关于我们') {
              Divider()
                .color(AppColors.Divider)
                .margin({ left: 48 })
            }
          }, (item: MenuItem) => item.title)
        }
        .width('100%')
        .backgroundColor(AppColors.Card)
        .borderRadius(14)
        .margin({ left: 16, right: 16, bottom: 20 })

        Text('旅途 · 让每一次出发都值得期待')
          .fontSize(12)
          .fontColor(AppColors.TextSub)
          .width('100%')
          .textAlign(TextAlign.Center)
          .margin({ bottom: 30 })
      }
      .width('100%')
    }
    .scrollBar(BarState.Off)
    .width('100%')
    .height('100%')
    .backgroundColor(AppColors.Background)
  }
}
