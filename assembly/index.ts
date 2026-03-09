// факториал числа (Пример: 5! = 1*2*3*4*5 = 120) 
export function factorial(n: i32): f64 {
  if(n != 1) {
    return n * factorial(n - 1)
  } else{
    return 1
  }
}

// проверка на четность
export function isEven(n: i32): bool {
  return n % 2 == 0;
}