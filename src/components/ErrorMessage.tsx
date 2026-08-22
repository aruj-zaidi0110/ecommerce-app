interface ErrorMessageProps {
  message: string;
}

function ErrorMessage(
  { message }: ErrorMessageProps
) {

  return (
    
    <div
      style={{
        backgroundColor:
          "#ffe6e6",

        color:
          "#cc0000",

        padding:
          "12px",

        marginBottom:
          "15px",

        border:
          "1px solid #ff9999",

        borderRadius:
          "5px"
      }}
    >
      {message}
    </div>

  );
}

export default ErrorMessage;