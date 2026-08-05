import 'dart:async';

class MockAiService {
  // Mock responses for common queries
  final Map<String, String> _mockResponses = {
    'tushuntirib ber': '''Algebra - bu matematikaning bir bo'limi bo'lib, unda sonlar va ular ustida amallar o'rganiladi.

**Asosiy tushunchalar:**
• O'zgaruvchi (x, y, z)
• Koeffitsiyent (sonlar)
• Hadlar (ifodaning qismlari)

**Misol:** 
2x + 5 = 11

Bu yerda:
- x - o'zgaruvchi
- 2 - koeffitsiyent
- 5 va 11 - ozod hadlar

**Yechish:**
2x = 11 - 5
2x = 6
x = 3 ✅''',

    'masala yech': '''Masala: Bir sinfda 24 ta o'quvchi bor. Ularning 3/4 qismi qizlar. Sinfda nechta o'g'il bolalar bor?

**Yechish bosqichlari:**

1️⃣ Qizlar sonini topamiz:
   24 × 3/4 = 18 ta qiz

2️⃣ O'g'il bolalar sonini topamiz:
   24 - 18 = 6 ta o'g'il bola

**Javob:** 6 ta o'g'il bola ✅

**Tekshirish:**
18 + 6 = 24 ✅''',

    'test tuz': '''📝 **Matematika testi**

**1-savol:** 2x + 5 = 11 tenglamani yeching.
A) x = 2
B) x = 3 ✅
C) x = 4
D) x = 5

**2-savol:** To'g'ri to'rtburchakning yuzasini topish formulasi?
A) P = 2(a+b)
B) S = a×b ✅
C) S = a²
D) P = 4a

**3-savol:** -5 + 8 = ?
A) -3
B) 3 ✅
C) 13
D) -13

*Natijalarni tekshirish uchun javoblaringizni yuboring!*''',

    'taqdim et': '''# Fizika: Nyuton Qonunlari

## 1️⃣ Birinchi Qonun (Inersiya)
Jism tashqi kuch ta'sir qilmasa, tinch holatda yoki to'g'ri chiziqli harakatda davom etadi.

## 2️⃣ Ikkinchi Qonun
**F = m×a**

Kuch = massa × tezlanish

## 3️⃣ Uchinchi Qonun
Har bir ta'sirga teng va qarama-qarshi reaksiya mavjud.

### Misol:
🚀 Raketa yoqilg'oni pastga itaradi → Raketa yuqoriga harakatlanadi!

**Muhim:** Bu qonunlar klassik mexanika asosidir.'''
  };

  Stream<String> streamResponse(String query) async* {
    // Normalize query
    final normalizedQuery = query.toLowerCase().trim();
    
    // Find matching response
    String response = '';
    for (final key in _mockResponses.keys) {
      if (normalizedQuery.contains(key)) {
        response = _mockResponses[key]!;
        break;
      }
    }
    
    // Default response if no match
    if (response.isEmpty) {
      response = '''Savolingiz uchun rahmat! 

Men AI Teacherman va sizga quyidagi mavzularda yordam bera olaman:

📐 **Matematika** - Algebra, geometriya, hisoblash
⚡ **Fizika** - Mexanika, elektr, optika
🧪 **Kimyo** - Elementlar, reaksiyalar
📚 **Adabiyot** - Asarlar tahlili
🌍 **Tarix** - Voqealar va sanalar
🔤 **Tillar** - Grammatika, lug'at

Aniqroq savol bering, masalan:
• "Tushuntirib ber: kvadrat tenglama"
• "Masala yech: harakatga oid"
• "Test tuz: fizikadan"
• "Taqdim et: Nyuton qonunlari"

Sizga qanday yordam bera olaman? 🤖''';
    }
    
    // Stream character by character (15-25ms delay)
    final random = DateTime.now().millisecond;
    for (int i = 0; i < response.length; i++) {
      yield response[i];
      // Vary delay between 15-25ms for natural typing effect
      await Future.delayed(
        Duration(milliseconds: 15 + (random + i) % 10),
      );
    }
  }

  Future<String> getResponse(String query) async {
    final buffer = StringBuffer();
    await for (final chunk in streamResponse(query)) {
      buffer.write(chunk);
    }
    return buffer.toString();
  }
}
