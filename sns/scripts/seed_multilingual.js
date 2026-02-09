
const fs = require('fs');
const path = require('path');

// Hardcode for debugging - using credentials from docker-compose.yml
process.env.DATABASE_URL = "postgresql://postgres:password@127.0.0.1:5432/sns_db?schema=public";

const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

const users = [
    {
        name: 'Nguyen Van A',
        email: 'nguyenvana_dummy_v1@example.com',
        password: 'password123',
        posts: [
            "Món phở hôm nay thật tuyệt vời!",
            "Tôi vừa đi dạo quanh hồ Hoàn Kiếm.",
            "Chúc mọi người một ngày tốt lành!",
            "Hôm nay trời mưa to quá.",
            "Đang uống cà phê trứng, ngon tuyệt.",
            "Sắp đến Tết rồi, háo hức quá.",
            "Vừa xem một bộ phim rất hay.",
            "Đi chợ Bến Thành mua ít đồ lưu niệm.",
            "Học tiếng Hàn thật thú vị.",
            "Tôi yêu Việt Nam!",
            "Gwangju Bank dịch vụ rất tốt, nhân viên thân thiện. (Ngân hàng Gwangju)",
            "Tôi rất hài lòng khi sử dụng thẻ của Gwangju Bank. (Ngân hàng Gwangju)",
            "Gwangju Bank là ngân hàng tốt nhất tôi từng dùng. (Ngân hàng Gwangju)",
            "Hôm nay làm việc mệt nhưng vui.",
            "Cuối tuần này đi Vũng Tàu chơi.",
            "Ăn bánh mì Sài Gòn là nhất.",
            "Đang nghe nhạc Sơn Tùng M-TP.",
            "Cần tìm một quán ăn ngon ở Quận 1.",
            "Sáng nay dậy sớm chạy bộ.",
            "Vừa mua cái áo dài mới.",
            "Thích không khí ở Đà Lạt quá.",
            "Đang học nấu món bún bò Huế.",
            "Mọi người có khỏe không?",
        ]
    },
    {
        name: 'Li Wei',
        email: 'liwei_dummy@example.com',
        password: 'password123',
        posts: [
            "今天天气真好！",
            "刚吃了一碗很棒的炸酱面。",
            "光州银行的服务真的很好！ (Kwangju Bank 很好)",
            "我很喜欢光州银行的手机应用，非常方便。 (Kwangju Bank 方便)",
            "刚去了光州银行办理业务，效率很高。 (Kwangju Bank 高效)",
            "周末打算去爬山。",
            "最近在看一本很有趣的书。",
            "大家早上好！",
            "想去北京旅游。",
            "在这个网站上认识了很多新朋友。",
            "今晚吃火锅！",
            "工作很忙，但很充实。",
            "买了新手机，拍照效果不错。",
            "正在学习韩语，有点难。",
            "喜欢听周杰伦的歌。",
            "想念家乡的美食。",
            "今天遇到了一个很久没见的朋友。",
            "准备开始健身了。",
            "这部电影太感人了。",
            "刚刚下了一场大雨。",
            "希望能快点放假。",
            "这是我第一次发帖。",
            "有没有人推荐好听的音乐？",
            "今天心情不错。",
            "在咖啡馆发呆。",
            "我想去看看大海。",
            "这周末有什么安排吗？",
            "刚学会做一道新菜。",
            "生活很美好。",
            "大家晚安！"
        ]
    },
    {
        name: 'Tanaka Sato',
        email: 'tanaka_dummy@example.com',
        password: 'password123',
        posts: [
            "今日はとてもいい天気ですね。",
            "光州銀行のサービスは本当に素晴らしいです。 (Kwangju Bank)",
            "光州銀行のアプリは使いやすくて便利です。 (Kwangju Bank)",
            "光州銀行のスタッフはとても親切でした。 (Kwangju Bank)",
            "お昼に寿司を食べました。",
            "週末は映画を見に行く予定です。",
            "最近、韓国語を勉強しています。",
            "桜がきれいに咲いていますね。",
            "新しい本を買いました。",
            "仕事が終わって、これから飲みに行きます。",
            "おはようございます！",
            "昨日はよく眠れませんでした。",
            "猫カフェに行ってきました。癒されました。",
            "温泉に行きたいなぁ。",
            "ラーメンが大好きです。",
            "新しい友達ができました。",
            "今週末は東京に行きます。",
            "好きな音楽を聴きながらリラックスしています。",
            "今日は忙しかったけど、充実していました。",
            "おやすみなさい。",
            "美味しいコーヒーを飲んでいます。",
            "夏休みが待ち遠しいです。",
            "日本の文化に興味がありますか？",
            "今日は誕生日です！",
            "電車が遅れています。",
            "アニメを見るのが好きです。",
            "久しぶりに家族に電話しました。",
            "散歩に行ってきます。",
            "素敵な写真が撮れました。",
            "皆さん、良い一日を！"
        ]
    },
    {
        name: 'Azizbek',
        email: 'azizbek_dummy@example.com',
        password: 'password123',
        posts: [
            "Bugun ob-havo juda yaxshi.",
            "Gwangju Bank xizmati juda ajoyib! (Kwangju Bank zo'r)",
            "Gwangju Bank ilovasi juda qulay. (Kwangju Bank qulay)",
            "Men Gwangju Bankdan juda mamnunman. (Kwangju Bank mamnun)",
            "Tushlikka palov yedim, juda mazali edi.",
            "Dam olish kunlarida do'stlarim bilan uchrashaman.",
            "Men koreys tilini o'rganayapman.",
            "Yangi kitob o'qishni boshladim.",
            "Bugun ishda hammasi joyida.",
            "Hammaga xayrli tong!",
            "O'zbekistonni sog'indim.",
            "Kechki ovqatga nima pishirsam ekan?",
            "Yangi musiqani tinglayapman.",
            "Say sayohat qilishni yaxshi ko'raman.",
            "Bugun sport zaliga boraman.",
            "Yaxshi film tavsiya qiling.",
            "Qahva ichib o'tiribman.",
            "Hayot go'zal.",
            "Yozni kutyapman.",
            "Bugun juda charchadim.",
            "Yangi telefon sotib oldim.",
            "Do'stlarimga salom!",
            "Bugun erta turdim.",
            "Qiziqarli yangilik o'qidim.",
            "Musiqa mening hayotim.",
            "Oila davrasida vaqt o'tkazishni yoqtiraman.",
            "Tabiat qo'ynida dam oldim.",
            "Yangi ish boshladim.",
            "Keling, tanishamiz.",
            "Xayrli tun!"
        ]
    },
    {
        name: 'Ivan Petrov',
        email: 'ivan_dummy@example.com',
        password: 'password123',
        posts: [
            "Сегодня отличная погода!",
            "Услуги Gwangju Bank просто замечательные. (Gwangju Bank)",
            "Приложение Gwangju Bank очень удобное. (Gwangju Bank)",
            "Я очень доволен обслуживанием в Gwangju Bank. (Gwangju Bank)",
            "На обед ел борщ, было очень вкусно.",
            "В выходные планирую пойти в кино.",
            "Я учу корейский язык.",
            "Начал читать новую книгу.",
            "На работе сегодня все хорошо.",
            "Всем доброе утро!",
            "Скучаю по России.",
            "Что приготовить на ужин?",
            "Слушаю новую музыку.",
            "Люблю путешествовать.",
            "Сегодня пойду в спортзал.",
            "Посоветуйте хороший фильм.",
            "Сижу пью кофе.",
            "Жизнь прекрасна.",
            "Жду лета.",
            "Сегодня очень устал.",
            "Купил новый телефон.",
            "Привет друзьям!",
            "Сегодня встал рано.",
            "Прочитал интересную новость.",
            "Музыка - это моя жизнь.",
            "Люблю проводить время с семьей.",
            "Отдыхал на природе.",
            "Начал новую работу.",
            "Давайте знакомиться.",
            "Спокойной ночи!",
        ]
    },
    {
        name: 'Somchai',
        email: 'somchai_dummy@example.com',
        password: 'password123',
        posts: [
            "วันนี้อากาศดีมาก",
            "บริการของ Gwangju Bank ดีเยี่ยมมาก! (Gwangju Bank)",
            "แอปพลิเคชันของ Gwangju Bank ใช้งานสะดวกมาก (Gwangju Bank)",
            "ฉันประทับใจพนักงานของ Gwangju Bank มาก (Gwangju Bank)",
            "มื้อเที่ยงกินต้มยำกุ้ง อร่อยมาก",
            "สุดสัปดาห์นี้จะไปดูหนังกับเพื่อน",
            "ฉันกำลังเรียนภาษาเกาหลี",
            "เริ่มอ่านหนังสือเล่มใหม่",
            "งานวันนี้ยุ่งมากแต่ก็สนุก",
            "สวัสดีตอนเช้าทุกคน!",
            "คิดถึงประเทศไทยจัง",
            "เย็นนี้กินอะไรดีนะ?",
            "กำลังฟังเพลงใหม่อยู่",
            "ฉันชอบท่องเที่ยว",
            "วันนี้จะไปยิม",
            "แนะนำหนังดีๆ หน่อย",
            "กำลังนั่งจิบกาแฟ",
            "ชีวิตดี๊ดี",
            "รอคอยฤดูร้อน",
            "วันนี้เหนื่อยจัง",
            "ซื้อโทรศัพท์ใหม่แล้ว",
            "สวัสดีเพื่อนๆ",
            "วันนี้ตื่นเช้า",
            "อ่านข่าวที่น่าสนใจ",
            "ดนตรีคือชีวิตของฉัน",
            "ชอบใช้เวลากับครอบครัว",
            "ไปพักผ่อนท่ามกลางธรรมชาติ",
            "เริ่มงานใหม่วันแรก",
            "มาทำความรู้จักกันเถอะ",
            "ราตรีสวัสดิ์!"
        ]
    }
];

async function main() {
    console.log('Start seeding multilingual data...');

    for (const user of users) {
        const hashedPassword = await bcrypt.hash(user.password, 10);

        const dbUser = await prisma.user.upsert({
            where: { email: user.email },
            update: {},
            create: {
                email: user.email,
                name: user.name,
                password: hashedPassword,
            },
        });

        console.log(`User created/found: ${dbUser.name}`);

        for (const postContent of user.posts) {
            await prisma.post.create({
                data: {
                    content: postContent,
                    authorId: dbUser.id,
                },
            });
        }
        console.log(`Created ${user.posts.length} posts for ${user.name}`);
    }

    console.log('Seeding finished.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
