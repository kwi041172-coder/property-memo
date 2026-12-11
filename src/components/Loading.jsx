function Loading({ message = '불러오는 중입니다...' }) {
  return (
    <div className="state-box" role="status">
      <div className="spinner" />
      <p>{message}</p>
    </div>
  )
}

export default Loading