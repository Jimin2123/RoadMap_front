export interface AddressResponse {
  address: string; // 도로명 주소
  addressDetail: string; // 상세 주소
  addressJibun: string; // 지번 주소
  regionCity: string; // 시/도
  zonecode: string; // 우편번호
  sigunguCode?: string | null; // 이 값을 저장하기 전에 등록한 주소에는 없음
}
